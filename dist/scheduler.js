// Constraint-aware task, dependency, and deadline scheduler for Dayboard.
// Combines Tarjan's SCC cycle detection, topological critical-path analysis,
// epistemic deadline-certainty classification, and precedence-aware
// Branch-and-Bound / Moore-Hodgson capacity optimization.

const HOUR_MS = 3600000;
const DAY_MS = 86400000;

export const CERTAINTY = Object.freeze({
  OBSERVED: 'OBSERVED',
  INFERRED: 'INFERRED',
  STALE: 'STALE',
  UNKNOWN: 'UNKNOWN'
});

/**
 * Parse a deadline string and classify its epistemic certainty.
 * OBSERVED: explicit ISO date-time with timezone offset or Z.
 * INFERRED: date-only YYYY-MM-DD (assumed 23:59:59+05:30).
 * STALE: explicitly marked unverified or older than staleAfterMs.
 * UNKNOWN: missing or unparseable deadline.
 */
export function classifyDeadline(deadline, options = {}) {
  const {now = Date.now(), verified = true, lastCheckedAt = null, staleDays = 7} = options;
  if (!deadline || typeof deadline !== 'string') {
    return {ts: Infinity, certainty: CERTAINTY.UNKNOWN, confidence: 0.25, bufferHours: 0};
  }
  const trimmed = deadline.trim();
  const dateOnly = /^\d{4}-\d{2}-\d{2}$/.test(trimmed);
  const hasExplicitTz = /(?:Z|[+-]\d{2}:?\d{2})$/i.test(trimmed);
  const parsed = Date.parse(dateOnly ? trimmed + 'T23:59:59+05:30' : trimmed);
  if (!Number.isFinite(parsed)) {
    return {ts: Infinity, certainty: CERTAINTY.UNKNOWN, confidence: 0.25, bufferHours: 0};
  }
  const isStale = verified === false || (Number.isFinite(lastCheckedAt) && now - lastCheckedAt > staleDays * DAY_MS);
  if (isStale) {
    return {ts: parsed, certainty: CERTAINTY.STALE, confidence: 0.5, bufferHours: 4};
  }
  if (dateOnly || !hasExplicitTz) {
    return {ts: parsed, certainty: CERTAINTY.INFERRED, confidence: 0.78, bufferHours: 2};
  }
  return {ts: parsed, certainty: CERTAINTY.OBSERVED, confidence: 0.98, bufferHours: 0.5};
}

/**
 * Tarjan's Strongly Connected Components (O(V + E)) + Kahn topological sort.
 * Detects cycles in prerequisite edges and computes downstream unlock reachability.
 * Edge direction: prereqId -> dependentId.
 */
export function analyzeDependencyDag(items, edges = []) {
  const nodes = new Map();
  const adj = new Map();
  const revAdj = new Map();
  for (const item of items) {
    if (!item?.id || nodes.has(item.id)) continue;
    nodes.set(item.id, item);
    adj.set(item.id, []);
    revAdj.set(item.id, []);
  }

  const validEdges = [];
  const seenEdge = new Set();
  for (const e of edges) {
    const from = e?.from;
    const to = e?.to;
    if (!from || !to || !nodes.has(from) || !nodes.has(to)) continue;
    const key = from + '->' + to;
    if (seenEdge.has(key)) continue;
    seenEdge.add(key);
    validEdges.push({from, to});
    adj.get(from).push(to);
    revAdj.get(to).push(from);
  }

  // Tarjan's SCC
  let index = 0;
  const indices = new Map();
  const lowlink = new Map();
  const onStack = new Set();
  const stack = [];
  const sccs = [];

  function strongConnect(v) {
    indices.set(v, index);
    lowlink.set(v, index);
    index++;
    stack.push(v);
    onStack.add(v);

    for (const w of adj.get(v)) {
      if (!indices.has(w)) {
        strongConnect(w);
        lowlink.set(v, Math.min(lowlink.get(v), lowlink.get(w)));
      } else if (onStack.has(w)) {
        lowlink.set(v, Math.min(lowlink.get(v), indices.get(w)));
      }
    }

    if (lowlink.get(v) === indices.get(v)) {
      const comp = [];
      let w;
      do {
        w = stack.pop();
        onStack.delete(w);
        comp.push(w);
      } while (w !== v);
      sccs.push(comp);
    }
  }

  for (const id of nodes.keys()) {
    if (!indices.has(id)) strongConnect(id);
  }

  const cycles = sccs.filter(c => c.length > 1 || (c.length === 1 && adj.get(c[0]).includes(c[0])));
  const cycleNodeSet = new Set(cycles.flat());

  // Kahn topological sort on acyclic subgraph (excluding cycle-breaking back-edges)
  const inDegree = new Map();
  for (const id of nodes.keys()) inDegree.set(id, 0);
  const dagEdges = [];
  for (const e of validEdges) {
    if (e.from === e.to) continue;
    if (cycleNodeSet.has(e.from) && cycleNodeSet.has(e.to)) continue;
    dagEdges.push(e);
    inDegree.set(e.to, inDegree.get(e.to) + 1);
  }

  const dagAdj = new Map([...nodes.keys()].map(id => [id, []]));
  const dagRev = new Map([...nodes.keys()].map(id => [id, []]));
  for (const e of dagEdges) {
    dagAdj.get(e.from).push(e.to);
    dagRev.get(e.to).push(e.from);
  }

  const queue = [];
  for (const [id, deg] of inDegree.entries()) {
    if (deg === 0) queue.push(id);
  }
  const topoOrder = [];
  while (queue.length) {
    const u = queue.shift();
    topoOrder.push(u);
    for (const v of dagAdj.get(u)) {
      const next = inDegree.get(v) - 1;
      inDegree.set(v, next);
      if (next === 0) queue.push(v);
    }
  }

  // Compute transitive downstream unlock count and critical-path earliest start (EST)
  const est = new Map();
  for (const id of topoOrder) {
    let maxPredFinish = 0;
    for (const p of dagRev.get(id)) {
      const pEffort = Math.max(0.25, Number(nodes.get(p)?.effortHours) || 1);
      maxPredFinish = Math.max(maxPredFinish, (est.get(p) ?? 0) + pEffort);
    }
    est.set(id, maxPredFinish);
  }

  const downstreamCount = new Map();
  for (let i = topoOrder.length - 1; i >= 0; i--) {
    const id = topoOrder[i];
    const reached = new Set();
    for (const nxt of dagAdj.get(id)) {
      reached.add(nxt);
      for (const d of downstreamCount.get(nxt) ?? []) reached.add(d);
    }
    downstreamCount.set(id, reached);
  }

  const unlockCounts = new Map();
  for (const [id, set] of downstreamCount.entries()) unlockCounts.set(id, set.size);

  return {
    cycles,
    cycleNodeSet,
    topoOrder,
    dagAdj,
    dagRev,
    est,
    unlockCounts
  };
}

/**
 * Moore-Hodgson's optimal unweighted unit-speed deadline scheduler (O(n log n)).
 * Maximizes the number of tasks completed before their deadlines.
 */
export function mooreHodgsonSchedule(jobs) {
  const sorted = [...jobs]
    .filter(j => Number.isFinite(j.deadlineHours) && j.effortHours > 0)
    .sort((a, b) => a.deadlineHours - b.deadlineHours || a.effortHours - b.effortHours);

  const onTime = [];
  const late = [];
  let totalTime = 0;

  for (const job of sorted) {
    onTime.push(job);
    totalTime += job.effortHours;
    if (totalTime > job.deadlineHours) {
      // Evict the longest-duration job in onTime to minimize totalTime
      let maxIdx = 0;
      for (let i = 1; i < onTime.length; i++) {
        if (onTime[i].effortHours > onTime[maxIdx].effortHours) maxIdx = i;
      }
      const [removed] = onTime.splice(maxIdx, 1);
      totalTime -= removed.effortHours;
      late.push(removed);
    }
  }

  return {onTime, late, totalTime};
}

/**
 * Exact Branch-and-Bound solver for weighted deadline-constrained subset selection
 * (0/1 Knapsack with deadlines + suffix upper-bound pruning).
 * For large N (> 32), falls back gracefully to greedy value-density + Moore-Hodgson.
 */
function selectOptimalSubset(jobs, maxBranchItems = 30) {
  const finite = jobs.filter(j => Number.isFinite(j.deadlineHours) && j.effortHours > 0);
  const openEnded = jobs.filter(j => !Number.isFinite(j.deadlineHours));
  if (!finite.length) return {selectedIds: new Set(openEnded.map(j => j.id)), method: 'open-ended'};

  // Sort by effective deadline ascending (EDF order is optimal for any feasible subset on 1 machine)
  const sorted = [...finite].sort((a, b) => a.deadlineHours - b.deadlineHours || b.value - a.value);

  if (sorted.length > maxBranchItems) {
    // High-scale polynomial heuristic: value-density weighted Moore-Hodgson
    const onTime = [];
    let total = 0;
    for (const j of sorted) {
      onTime.push(j);
      total += j.effortHours;
      if (total > j.deadlineHours) {
        let worstIdx = 0;
        let worstScore = Infinity;
        for (let i = 0; i < onTime.length; i++) {
          const density = onTime[i].value / Math.max(0.25, onTime[i].effortHours);
          if (density < worstScore) { worstScore = density; worstIdx = i; }
        }
        const [removed] = onTime.splice(worstIdx, 1);
        total -= removed.effortHours;
      }
    }
    return {
      selectedIds: new Set([...onTime.map(j => j.id), ...openEnded.map(j => j.id)]),
      method: 'value-density-moore-hodgson'
    };
  }

  const n = sorted.length;
  const suffixVal = new Float64Array(n + 1);
  for (let i = n - 1; i >= 0; i--) suffixVal[i] = suffixVal[i + 1] + sorted[i].value;

  let bestValue = -1;
  let bestCount = -1;
  let bestMask = [];
  const curMask = new Array(n).fill(false);

  function dfs(idx, timeUsed, valSoFar, countSoFar) {
    if (valSoFar + suffixVal[idx] < bestValue) return;
    if (idx === n) {
      if (valSoFar > bestValue || (valSoFar === bestValue && countSoFar > bestCount)) {
        bestValue = valSoFar;
        bestCount = countSoFar;
        bestMask = curMask.slice();
      }
      return;
    }
    const item = sorted[idx];
    // Branch 1: include item if it finishes by its effective deadline
    if (timeUsed + item.effortHours <= item.deadlineHours + 1e-9) {
      curMask[idx] = true;
      dfs(idx + 1, timeUsed + item.effortHours, valSoFar + item.value, countSoFar + 1);
      curMask[idx] = false;
    }
    // Branch 2: defer item
    dfs(idx + 1, timeUsed, valSoFar, countSoFar);
  }

  dfs(0, 0, 0, 0);
  const selectedIds = new Set(openEnded.map(j => j.id));
  for (let i = 0; i < n; i++) {
    if (bestMask[i]) selectedIds.add(sorted[i].id);
  }
  return {selectedIds, method: 'exact-branch-and-bound'};
}

/**
 * Main entry point: builds a precedence-respecting, capacity-aware execution plan.
 *
 * @param {Array} rawItems - {id, title, deadline, effortHours, priority, verified, lastCheckedAt, done, href, hrefLabel, source}
 * @param {Object} options - {now, hoursPerDay, horizonDays, edges}
 */
export function solveOptimalSchedule(rawItems = [], options = {}) {
  const {
    now = Date.now(),
    hoursPerDay = 4,
    horizonDays = 14,
    edges = []
  } = options;

  const safeHoursPerDay = Math.max(0.5, Math.min(16, Number(hoursPerDay) || 4));
  const capacityFactor = safeHoursPerDay / 24;
  const horizonFocusHours = safeHoursPerDay * horizonDays;

  const activeItems = rawItems.filter(it => it && it.id && !it.done);
  const dag = analyzeDependencyDag(activeItems, edges);

  const enriched = activeItems.map(item => {
    const dl = classifyDeadline(item.deadline, {
      now,
      verified: item.verified,
      lastCheckedAt: item.lastCheckedAt
    });
    const effortHours = Math.max(0.25, Math.min(80, Number(item.effortHours) || 2));
    const basePriority = Math.max(1, Math.min(5, Number(item.priority) || 2));
    const unlocks = dag.unlockCounts.get(item.id) || 0;
    const value = basePriority * 10 + unlocks * 6 + (dl.certainty === CERTAINTY.OBSERVED ? 2 : 0);

    // Available focus hours before deadline = wall-clock hours * (hoursPerDay / 24) - uncertainty buffer
    const wallHoursLeft = Number.isFinite(dl.ts) ? (dl.ts - now) / HOUR_MS : Infinity;
    const deadlineHours = Number.isFinite(wallHoursLeft)
      ? Math.max(0, wallHoursLeft * capacityFactor - dl.bufferHours)
      : Infinity;

    return {
      ...item,
      effortHours,
      basePriority,
      unlocks,
      value,
      deadlineTs: dl.ts,
      certainty: dl.certainty,
      confidence: dl.confidence,
      bufferHours: dl.bufferHours,
      deadlineHours,
      inCycle: dag.cycleNodeSet.has(item.id)
    };
  });

  // Propagate effective deadlines backward through DAG:
  // A prerequisite must finish early enough for its tightest dependent to also finish on time.
  const byId = new Map(enriched.map(it => [it.id, it]));
  for (let i = dag.topoOrder.length - 1; i >= 0; i--) {
    const id = dag.topoOrder[i];
    const node = byId.get(id);
    if (!node) continue;
    for (const depId of dag.dagAdj.get(id) ?? []) {
      const dep = byId.get(depId);
      if (!dep || !Number.isFinite(dep.deadlineHours)) continue;
      const requiredFinish = Math.max(0, dep.deadlineHours - dep.effortHours);
      if (requiredFinish < node.deadlineHours) node.deadlineHours = requiredFinish;
    }
  }

  // Optimal subset selection under capacity + deadline constraints
  const {selectedIds, method} = selectOptimalSubset(enriched);

  // Build final precedence-respecting execution order:
  // 1) Selected on-time items in topological + EDF + value order
  // 2) Deferred/late items sorted by priority & deadline
  const scheduled = [];
  const deferred = [];
  const remaining = new Set(enriched.map(x => x.id));
  const selectedPool = enriched.filter(x => selectedIds.has(x.id));
  const selectedSet = new Set(selectedPool.map(x => x.id));

  let clockHours = 0;
  const completedInPlan = new Set();

  // Kahn-guided priority queue for selected items
  while (selectedSet.size > 0) {
    const ready = [];
    for (const id of selectedSet) {
      const preds = dag.dagRev.get(id) ?? [];
      if (preds.every(p => completedInPlan.has(p) || !selectedSet.has(p))) {
        ready.push(byId.get(id));
      }
    }
    if (!ready.length) break; // safety against unexpected cycle
    ready.sort((a, b) => a.deadlineHours - b.deadlineHours || b.value - a.value);
    const next = ready[0];
    selectedSet.delete(next.id);
    remaining.delete(next.id);
    completedInPlan.add(next.id);

    const startHour = clockHours;
    const finishHour = clockHours + next.effortHours;
    clockHours = finishHour;
    const slackHours = Number.isFinite(next.deadlineHours) ? next.deadlineHours - finishHour : Infinity;

    scheduled.push({
      ...next,
      startHour: +startHour.toFixed(2),
      finishHour: +finishHour.toFixed(2),
      slackHours: Number.isFinite(slackHours) ? +slackHours.toFixed(2) : Infinity,
      status: slackHours < 0 ? 'LATE' : slackHours < 2 ? 'CRITICAL' : 'ON_TIME'
    });
  }

  for (const id of remaining) {
    const item = byId.get(id);
    deferred.push({
      ...item,
      startHour: null,
      finishHour: null,
      slackHours: Number.isFinite(item.deadlineHours) ? +(item.deadlineHours - clockHours - item.effortHours).toFixed(2) : Infinity,
      status: item.deadlineHours <= 0 ? 'MISSED' : 'DEFERRED'
    });
  }
  deferred.sort((a, b) => b.value - a.value || a.deadlineHours - b.deadlineHours);

  const totalRequiredHours = enriched.reduce((sum, x) => sum + x.effortHours, 0);
  const finiteItems = enriched.filter(x => Number.isFinite(x.deadlineHours));
  const finiteDemandHours = finiteItems.reduce((sum, x) => sum + x.effortHours, 0);
  const maxDeadlineHorizon = finiteItems.length
    ? Math.max(...finiteItems.map(x => x.deadlineHours))
    : horizonFocusHours;
  const effectiveHorizonHours = Math.min(horizonFocusHours, Math.max(safeHoursPerDay, maxDeadlineHorizon));

  return {
    now,
    hoursPerDay: safeHoursPerDay,
    horizonDays,
    method,
    cycles: dag.cycles,
    scheduled,
    deferred,
    summary: {
      totalTasks: enriched.length,
      onTimeCount: scheduled.filter(x => x.status !== 'LATE').length,
      criticalCount: scheduled.filter(x => x.status === 'CRITICAL').length,
      deferredCount: deferred.length,
      cycleCount: dag.cycles.length,
      totalRequiredHours: +totalRequiredHours.toFixed(1),
      finiteDemandHours: +finiteDemandHours.toFixed(1),
      scheduledHours: +clockHours.toFixed(1),
      horizonFocusHours: +effectiveHorizonHours.toFixed(1),
      overloaded: deferred.some(x => x.status === 'DEFERRED')
    }
  };
}

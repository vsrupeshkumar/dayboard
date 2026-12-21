import assert from 'node:assert/strict';
import {
  CERTAINTY,
  classifyDeadline,
  analyzeDependencyDag,
  mooreHodgsonSchedule,
  solveOptimalSchedule
} from '../dist/scheduler.js';

const NOW = Date.parse('2026-12-21T10:00:00Z');
const HOUR = 3600000;
const isoPlusHours = h => new Date(NOW + h * HOUR).toISOString();

// 1. Epistemic certainty classification
assert.equal(classifyDeadline('2026-12-25T18:00:00+05:30', {now: NOW}).certainty, CERTAINTY.OBSERVED);
assert.equal(classifyDeadline('2026-12-25', {now: NOW}).certainty, CERTAINTY.INFERRED);
assert.equal(classifyDeadline('2026-12-25T18:00:00Z', {now: NOW, verified: false}).certainty, CERTAINTY.STALE);
assert.equal(classifyDeadline('', {now: NOW}).certainty, CERTAINTY.UNKNOWN);

// 2. Tarjan SCC cycle detection & transitive unlock counts
{
  const items = [
    {id: 'a', effortHours: 1},
    {id: 'b', effortHours: 1},
    {id: 'c', effortHours: 1},
    {id: 'd', effortHours: 1},
    {id: 'e', effortHours: 1}
  ];
  const edges = [
    {from: 'a', to: 'b'},
    {from: 'b', to: 'c'},
    {from: 'c', to: 'a'}, // 3-node cycle a->b->c->a
    {from: 'd', to: 'e'}
  ];
  const dag = analyzeDependencyDag(items, edges);
  assert.equal(dag.cycles.length, 1, 'Expected 1 strongly connected component cycle');
  assert.equal(dag.cycles[0].length, 3);
  assert.equal(dag.unlockCounts.get('d'), 1);
  assert.equal(dag.unlockCounts.get('e'), 0);
}

// 3. Moore-Hodgson optimality: maximizes count of on-time tasks
{
  const jobs = [
    {id: 'long', deadlineHours: 6, effortHours: 6},
    {id: 's1', deadlineHours: 7, effortHours: 2},
    {id: 's2', deadlineHours: 8, effortHours: 3}
  ];
  const res = mooreHodgsonSchedule(jobs);
  assert.equal(res.onTime.length, 2);
  assert.deepEqual(res.late.map(x => x.id), ['long']);
}

// 4. Branch-and-Bound outperforms naive urgency when capacity is tight
// 16h/day capacity -> 12h wall time = 8h - 0.5h buffer = 7.5h focus hours
{
  const plan = solveOptimalSchedule([
    {id: 'low-trap', title: 'Long low-value task', deadline: isoPlusHours(11), effortHours: 6, priority: 1, verified: true},
    {id: 'high-1', title: 'High-value A', deadline: isoPlusHours(12), effortHours: 3, priority: 5, verified: true},
    {id: 'high-2', title: 'High-value B', deadline: isoPlusHours(12), effortHours: 3, priority: 5, verified: true}
  ], {now: NOW, hoursPerDay: 16});

  assert.equal(plan.method, 'exact-branch-and-bound');
  const scheduledIds = plan.scheduled.map(x => x.id);
  assert.ok(scheduledIds.includes('high-1') && scheduledIds.includes('high-2'), 'Must select both high-value tasks');
  assert.deepEqual(plan.deferred.map(x => x.id), ['low-trap']);
}

// 5. Precedence-constrained scheduling: prerequisite always precedes dependent
{
  const plan = solveOptimalSchedule([
    {id: 'dep', title: 'Submit project', deadline: isoPlusHours(12), effortHours: 2, priority: 5, verified: true},
    {id: 'pre', title: 'Build core API', deadline: isoPlusHours(48), effortHours: 3, priority: 2, verified: true}
  ], {
    now: NOW,
    hoursPerDay: 24,
    edges: [{from: 'pre', to: 'dep'}]
  });
  const order = plan.scheduled.map(x => x.id);
  assert.deepEqual(order, ['pre', 'dep'], 'Prerequisite must be scheduled before dependent despite later raw deadline');
  assert.ok(plan.scheduled[0].unlocks === 1);
}

// 6. Scale & performance benchmark (500 tasks, 1000 dependency edges)
{
  const bigItems = Array.from({length: 500}, (_, i) => ({
    id: 'n' + i,
    title: 'Task ' + i,
    deadline: isoPlusHours(24 + (i % 200)),
    effortHours: 1 + (i % 3),
    priority: 1 + (i % 5),
    verified: i % 2 === 0
  }));
  const bigEdges = Array.from({length: 1000}, (_, i) => ({
    from: 'n' + i % 400,
    to: 'n' + ((i % 400) + 1 + (i % 50))
  })).filter(e => Number(e.to.slice(1)) < 500);

  const t0 = performance.now();
  const bigPlan = solveOptimalSchedule(bigItems, {now: NOW, hoursPerDay: 6, edges: bigEdges});
  const elapsedMs = performance.now() - t0;

  assert.equal(bigPlan.method, 'value-density-moore-hodgson');
  assert.equal(bigPlan.summary.totalTasks, 500);
  assert.ok(elapsedMs < 250, `Expected <250ms for 500 tasks, got ${elapsedMs.toFixed(1)}ms`);
  console.log(`SCHEDULER TESTS PASSED (500-task DAG solved in ${elapsedMs.toFixed(2)} ms)`);
}

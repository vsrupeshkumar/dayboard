const WORKSPACE_KEY = 'dayboard-workspace-v1';

export const nicheSpaces = [
  {id:'hackathons', label:'Hackathons & Sprints', icon:'◷', keywords:/hackathon|devpost|unstop|hack2skill|submission|pitch|demo|ppt/i},
  {id:'open-source', label:'Open Source & PRs', icon:'◇', keywords:/gsoc|pr\b|pull request|issue|repo|github|gitlab|foss|outreachy|lfx|opencode/i},
  {id:'hiring', label:'Hiring, PPO & Internships', icon:'💼', keywords:/intern|ppo|fte|resume|interview|oa\b|coding test|hiring|referral|linkedin/i},
  {id:'research', label:'Research & Papers', icon:'✍', keywords:/paper|arxiv|ieee|neurips|icml|experiment|benchmark|dataset|ablation|citation/i},
  {id:'security', label:'Bug Bounty & Security', icon:'◈', keywords:/bounty|cve|vuln|xss|idor|ssrf|pentest|ctf|audit|juspay/i},
  {id:'study', label:'College & DSA', icon:'▤', keywords:/dsa|leetcode|exam|assignment|semester|cgpa|lab|quiz|syllabus|college/i},
  {id:'social', label:'Social & Content', icon:'✎', keywords:/tweet|thread|post|blog|youtube|video|content|newsletter|x\.com/i},
  {id:'gamedev', label:'Game Dev & Bucket List', icon:'🎮', keywords:/roblox|unreal|blender|steam|play\s*store|app\s*store|browser\s*game|webgl|luau|fbx|glb|game\s*dev/i},
  {id:'ideas', label:'Ideas & Scratchpad', icon:'✦', keywords:/idea|maybe|someday|brainstorm|note|build|app|saas/i}
];

export const workStatuses = [
  ['inbox', 'Inbox'],
  ['triaged', 'Triaged'],
  ['progress', 'In Progress'],
  ['waiting', 'Waiting'],
  ['done', 'Done']
];

export function detectSpace(text) {
  const s = String(text || '');
  for (const sp of nicheSpaces) {
    if (sp.keywords.test(s)) return sp.id;
  }
  return 'ideas';
}

export function extractFirstUrl(text) {
  const m = String(text || '').match(/https?:\/\/[^\s<>"')]+/i);
  return m ? m[0] : '';
}

export function extractFirstDate(text) {
  const m = String(text || '').match(/\b(202\d-\d{2}-\d{2})\b/);
  return m ? m[1] : '';
}

function makeId() {
  return 'ws-' + (typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : Date.now() + '-' + Math.random().toString(36).slice(2, 7));
}

function normalizeSubtasks(raw) {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(st => st && typeof st.text === 'string' && st.text.trim())
    .map(st => ({text: st.text.trim(), done: Boolean(st.done)}));
}

function normalizeItem(it) {
  const spaceIds = new Set(nicheSpaces.map(s => s.id));
  const statusIds = new Set(workStatuses.map(([id]) => id));
  return {
    id: it?.id ? String(it.id) : makeId(),
    title: String(it?.title || 'Untitled item').trim(),
    space: spaceIds.has(it?.space) ? it.space : detectSpace(it?.title || ''),
    priority: ['P1', 'P2', 'P3', 'P4'].includes(it?.priority) ? it.priority : 'P2',
    status: statusIds.has(it?.status) ? it.status : 'inbox',
    due: typeof it?.due === 'string' ? it.due.trim() : '',
    url: typeof it?.url === 'string' ? it.url.trim() : '',
    notes: typeof it?.notes === 'string' ? it.notes : '',
    subtasks: normalizeSubtasks(it?.subtasks),
    createdAt: Number.isFinite(it?.createdAt) ? it.createdAt : Date.now()
  };
}

function loadWorkspace() {
  const baseUi = {space:'all', status:'active', q:'', bulkOpen:false, expanded:{}};
  try {
    const raw = JSON.parse(localStorage.getItem(WORKSPACE_KEY) || '{}');
    const ui = raw.ui && typeof raw.ui === 'object' ? {...baseUi, ...raw.ui} : baseUi;
    if (!ui.expanded || typeof ui.expanded !== 'object' || Array.isArray(ui.expanded)) ui.expanded = {};
    return {
      items: Array.isArray(raw.items) ? raw.items.map(normalizeItem) : [],
      ui
    };
  } catch {
    return {items:[], ui:baseUi};
  }
}

function saveWorkspace(data) {
  try { localStorage.setItem(WORKSPACE_KEY, JSON.stringify(data)); } catch {}
}

function el(tag, text = '', cls = '') {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (cls) node.className = cls;
  return node;
}

function preserveScroll(fn) {
  const x = typeof window !== 'undefined' ? window.scrollX : 0;
  const y = typeof window !== 'undefined' ? window.scrollY : 0;
  fn();
  if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') window.scrollTo(x, y);
}

export function parseBulkLines(rawText, spaceOverride = 'auto', defaultPriority = 'P2', defaultStatus = 'inbox') {
  const rawLines = String(rawText || '').split(/\r?\n/);
  const nonEmpty = rawLines.filter(l => l.trim().length > 0);
  if (!nonEmpty.length) return [];
  const minIndent = Math.min(...nonEmpty.map(l => (l.match(/^(\s*)/)?.[1].length ?? 0)));
  const items = [];

  for (const rawLine of rawLines) {
    if (!rawLine.trim()) continue;
    const dedented = rawLine.slice(minIndent);
    const indent = dedented.match(/^(\s*)/)?.[1].length ?? 0;
    const trimmed = dedented.trim();

    const checkMatch = trimmed.match(/^(?:[-*•]\s*)?\[(x|X| )\]\s*(.+)$/);
    const bulletStripped = checkMatch
      ? checkMatch[2].trim()
      : trimmed.replace(/^(?:[-*•]+|\d+[.)])\s+/, '').trim();
    if (!bulletStripped) continue;

    const isChecked = Boolean(checkMatch && /x/i.test(checkMatch[1]));
    if (indent >= 2 && items.length > 0) {
      items[items.length - 1].subtasks.push({text: bulletStripped, done: isChecked});
      continue;
    }

    const url = extractFirstUrl(bulletStripped);
    const due = extractFirstDate(bulletStripped);
    const priMatch = bulletStripped.match(/(?:^|\s)(\[?(P[1-4])\]?)(?=\s|$)/i);
    const priority = priMatch ? priMatch[2].toUpperCase() : (defaultPriority || 'P2');
    let cleanTitle = bulletStripped;
    if (url) cleanTitle = cleanTitle.replace(url, '');
    if (priMatch) cleanTitle = cleanTitle.replace(priMatch[1], '');
    cleanTitle = cleanTitle.replace(/\s+/g, ' ').trim() || url;

    const space = spaceOverride === 'auto' ? detectSpace(bulletStripped) : spaceOverride;
    items.push({
      id: makeId(),
      title: cleanTitle,
      space,
      priority,
      status: isChecked ? 'done' : (defaultStatus || 'inbox'),
      due,
      url,
      notes: '',
      subtasks: [],
      createdAt: Date.now()
    });
  }
  return items;
}

export function toMarkdown(items) {
  const lines = ['# Dayboard Workspace Export', ''];
  for (const sp of nicheSpaces) {
    const group = items.filter(it => it.space === sp.id);
    if (!group.length) continue;
    lines.push(`## ${sp.icon} ${sp.label}`, '');
    for (const it of group) {
      const check = it.status === 'done' ? 'x' : ' ';
      const meta = [it.priority || 'P2', it.status, it.due ? `due ${it.due}` : '', it.url || ''].filter(Boolean).join(' · ');
      lines.push(`- [${check}] **${it.title}** (${meta})`);
      if (it.notes) lines.push(`  - ${it.notes}`);
      if (Array.isArray(it.subtasks)) {
        for (const st of it.subtasks) {
          if (st && st.text) lines.push(`  - [${st.done ? 'x' : ' '}] ${st.text}`);
        }
      }
    }
    lines.push('');
  }
  return lines.join('\n');
}

export function showWorkspace(panel) {
  const data = loadWorkspace();
  const spaceMap = Object.fromEntries(nicheSpaces.map(s => [s.id, s]));

  const head = el('div', '', 'panel-head');
  head.append(el('h2', 'Workspaces & Messy Work Inbox'));
  const headActions = el('div', '', 'panel-actions');

  const clearDoneBtn = el('button', 'Clear done', 'danger-quiet');
  clearDoneBtn.type = 'button';
  clearDoneBtn.addEventListener('click', () => {
    const doneIds = new Set(data.items.filter(it => it.status === 'done').map(it => it.id));
    if (!doneIds.size) return;
    data.items = data.items.filter(it => !doneIds.has(it.id));
    for (const id of doneIds) delete data.ui.expanded[id];
    saveWorkspace(data);
    preserveScroll(() => { renderSummaryCards(); renderList(); updateClearDone(); });
  });

  const mdBtn = el('button', 'Export Markdown');
  mdBtn.type = 'button';
  mdBtn.addEventListener('click', () => {
    const blob = new Blob([toMarkdown(data.items)], {type:'text/markdown;charset=utf-8'});
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'dayboard-workspace.md';
    a.click();
  });
  headActions.append(clearDoneBtn, mdBtn);
  head.append(headActions);

  function updateClearDone() {
    const doneCount = data.items.filter(it => it.status === 'done').length;
    clearDoneBtn.textContent = doneCount ? `Clear done (${doneCount})` : 'Clear done';
    clearDoneBtn.disabled = doneCount === 0;
  }
  updateClearDone();

  const intro = el('p', 'Drop single tasks or paste messy multi-line lists, links, and dates. Dayboard auto-triages them into niche spaces with inline sub-task checklists and syncs due dates to #calendar.');

  // Niche-space summary cards at the top with quick counts + one-click filter
  const cardsWrap = el('div', '', 'atlas-tracks');
  cardsWrap.setAttribute('role', 'group');
  cardsWrap.setAttribute('aria-label', 'Niche space summary cards');

  function renderSummaryCards() {
    cardsWrap.replaceChildren();
    const totalActive = data.items.filter(it => it.status !== 'done').length;
    const totalDone = data.items.length - totalActive;
    const totalDated = data.items.filter(it => it.status !== 'done' && /^\d{4}-\d{2}-\d{2}$/.test(it.due || '')).length;

    const allCard = el('button', '', 'atlas-track-card');
    allCard.type = 'button';
    allCard.setAttribute('aria-pressed', String(data.ui.space === 'all'));
    allCard.append(
      el('strong', '✦ All Spaces'),
      el('span', `${totalActive} active · ${totalDone} done${totalDated ? ` · ${totalDated} due` : ''}`)
    );
    allCard.addEventListener('click', () => {
      data.ui.space = 'all';
      saveWorkspace(data);
      preserveScroll(() => { renderSummaryCards(); renderList(); });
    });
    cardsWrap.append(allCard);

    for (const sp of nicheSpaces) {
      const spItems = data.items.filter(it => it.space === sp.id);
      const active = spItems.filter(it => it.status !== 'done').length;
      const done = spItems.length - active;
      const subs = spItems.flatMap(it => normalizeSubtasks(it.subtasks));
      const subDone = subs.filter(st => st.done).length;
      const parts = [`${active} active`];
      if (done) parts.push(`${done} done`);
      if (subs.length) parts.push(`${subDone}/${subs.length} steps`);
      if (!spItems.length) parts.push('Empty');

      const card = el('button', '', 'atlas-track-card');
      card.type = 'button';
      card.setAttribute('aria-pressed', String(data.ui.space === sp.id));
      card.append(el('strong', `${sp.icon} ${sp.label}`), el('span', parts.join(' · ')));
      card.addEventListener('click', () => {
        data.ui.space = data.ui.space === sp.id ? 'all' : sp.id;
        saveWorkspace(data);
        preserveScroll(() => { renderSummaryCards(); renderList(); });
      });
      cardsWrap.append(card);
    }
  }
  renderSummaryCards();

  // Quick single-line messy-work capture form
  const form = el('form', '', 'cc-inline');
  const titleInput = el('input');
  titleInput.type = 'text';
  titleInput.required = true;
  titleInput.placeholder = 'Dump messy work, link, or task (auto-detects space, URL & YYYY-MM-DD)…';
  titleInput.setAttribute('aria-label', 'Messy work or task');

  const spaceSel = el('select');
  spaceSel.setAttribute('aria-label', 'Niche space');
  const autoOpt = el('option', 'Auto-detect space');
  autoOpt.value = 'auto';
  spaceSel.append(autoOpt);
  for (const sp of nicheSpaces) {
    const o = el('option', `${sp.icon} ${sp.label}`);
    o.value = sp.id;
    spaceSel.append(o);
  }

  const priSel = el('select');
  priSel.setAttribute('aria-label', 'Priority');
  for (const [v, l] of [['P1','P1 · Critical'],['P2','P2 · High'],['P3','P3 · Normal'],['P4','P4 · Someday']]) {
    const o = el('option', l);
    o.value = v;
    if (v === 'P2') o.selected = true;
    priSel.append(o);
  }

  const dueInput = el('input');
  dueInput.type = 'date';
  dueInput.setAttribute('aria-label', 'Due date');
  dueInput.style.maxWidth = '150px';

  const addBtn = el('button', '+ Capture', 'primary');
  addBtn.type = 'submit';
  form.append(titleInput, spaceSel, priSel, dueInput, addBtn);

  form.addEventListener('submit', e => {
    e.preventDefault();
    const raw = titleInput.value.trim();
    if (!raw) return;
    const url = extractFirstUrl(raw);
    const due = dueInput.value || extractFirstDate(raw);
    const space = spaceSel.value === 'auto' ? detectSpace(raw) : spaceSel.value;
    const cleanTitle = raw.replace(url, '').replace(/\s+/g, ' ').trim() || url;
    data.items.unshift({
      id: makeId(),
      title: cleanTitle,
      space,
      priority: priSel.value || 'P2',
      status: 'inbox',
      due,
      url,
      notes: '',
      subtasks: [],
      createdAt: Date.now()
    });
    titleInput.value = '';
    dueInput.value = '';
    saveWorkspace(data);
    preserveScroll(() => { renderSummaryCards(); renderList(); updateClearDone(); });
  });

  // Multi-line Bulk Capture (paste messy lines/links & auto-triage each line into its niche space)
  const bulkBox = el('details', '', 'subbox');
  bulkBox.open = Boolean(data.ui.bulkOpen);
  bulkBox.addEventListener('toggle', () => {
    data.ui.bulkOpen = Boolean(bulkBox.open);
    saveWorkspace(data);
  });
  bulkBox.append(el('summary', '📥 Bulk Capture — Paste messy lines, links & dates to auto-triage into niche spaces'));

  const bulkForm = el('form');
  const bulkArea = el('textarea', '', 'cc-compose');
  bulkArea.rows = 5;
  bulkArea.placeholder = [
    'Paste messy lines, links, dates, or nested sub-tasks (2-space indent becomes sub-tasks):',
    '- Submit GSoC PR https://github.com/org/repo 2026-12-28 P1',
    '- Prep LeetCode DP & graph sheet',
    '  - Solve 5 tree problems',
    '  - Review sliding window notes',
    '- Draft NeurIPS workshop abstract https://arxiv.org/'
  ].join('\n');
  bulkArea.setAttribute('aria-label', 'Bulk capture lines');

  const bulkControls = el('div', '', 'cc-inline');
  const bulkSpaceSel = el('select');
  bulkSpaceSel.setAttribute('aria-label', 'Bulk capture space mode');
  const bulkAuto = el('option', 'Auto-triage per line');
  bulkAuto.value = 'auto';
  bulkSpaceSel.append(bulkAuto);
  for (const sp of nicheSpaces) {
    const o = el('option', `Force: ${sp.icon} ${sp.label}`);
    o.value = sp.id;
    bulkSpaceSel.append(o);
  }

  const bulkPriSel = el('select');
  bulkPriSel.setAttribute('aria-label', 'Bulk default priority');
  for (const [v, l] of [['P1','Default P1 · Critical'],['P2','Default P2 · High'],['P3','Default P3 · Normal'],['P4','Default P4 · Someday']]) {
    const o = el('option', l);
    o.value = v;
    if (v === 'P2') o.selected = true;
    bulkPriSel.append(o);
  }

  const bulkStatusSel = el('select');
  bulkStatusSel.setAttribute('aria-label', 'Bulk initial status');
  for (const [v, l] of workStatuses.slice(0, 3)) {
    const o = el('option', `Status: ${l}`);
    o.value = v;
    if (v === 'triaged') o.selected = true;
    bulkStatusSel.append(o);
  }

  const bulkSubmit = el('button', 'Triage & Capture All', 'primary');
  bulkSubmit.type = 'submit';
  const bulkClear = el('button', 'Clear');
  bulkClear.type = 'button';
  bulkControls.append(bulkSpaceSel, bulkPriSel, bulkStatusSel, bulkSubmit, bulkClear);

  const bulkPreview = el('p', 'Paste multiple lines above to preview how each item auto-routes into niche spaces.', 'meta');

  function updateBulkPreview() {
    const parsed = parseBulkLines(bulkArea.value, bulkSpaceSel.value, bulkPriSel.value, bulkStatusSel.value);
    if (!parsed.length) {
      bulkPreview.textContent = 'Paste multiple lines above to preview how each item auto-routes into niche spaces.';
      return;
    }
    const counts = new Map();
    let subTotal = 0;
    for (const it of parsed) {
      counts.set(it.space, (counts.get(it.space) || 0) + 1);
      subTotal += it.subtasks.length;
    }
    const breakdown = [...counts.entries()]
      .map(([id, cnt]) => `${cnt} ${spaceMap[id]?.label || id}`)
      .join(', ');
    bulkPreview.textContent = `Ready to capture ${parsed.length} item${parsed.length === 1 ? '' : 's'}${subTotal ? ` (${subTotal} sub-task${subTotal === 1 ? '' : 's'})` : ''}: ${breakdown}.`;
  }

  bulkArea.addEventListener('input', updateBulkPreview);
  bulkSpaceSel.addEventListener('change', updateBulkPreview);
  bulkPriSel.addEventListener('change', updateBulkPreview);
  bulkStatusSel.addEventListener('change', updateBulkPreview);

  bulkClear.addEventListener('click', () => {
    bulkArea.value = '';
    updateBulkPreview();
  });

  bulkForm.addEventListener('submit', e => {
    e.preventDefault();
    const created = parseBulkLines(bulkArea.value, bulkSpaceSel.value, bulkPriSel.value, bulkStatusSel.value);
    if (!created.length) return;
    for (const it of created) {
      if (it.subtasks.length) data.ui.expanded[it.id] = true;
    }
    data.items.unshift(...created);
    bulkArea.value = '';
    updateBulkPreview();
    saveWorkspace(data);
    preserveScroll(() => { renderSummaryCards(); renderList(); updateClearDone(); });
  });

  bulkForm.append(bulkArea, bulkControls, bulkPreview);
  bulkBox.append(bulkForm);

  // Filter toolbar
  const toolbar = el('div', '', 'toolbar');
  const search = el('input');
  search.type = 'search';
  search.value = data.ui.q || '';
  search.placeholder = 'Filter messy work, sub-tasks, notes, or links…';
  search.setAttribute('aria-label', 'Filter workspace items');

  const statusFilter = el('select');
  statusFilter.setAttribute('aria-label', 'Filter by status');
  for (const [v, l] of [['active','Active (not Done)'],['all','All statuses'],...workStatuses]) {
    const o = el('option', l);
    o.value = v;
    statusFilter.append(o);
  }
  statusFilter.value = data.ui.status || 'active';

  const countEl = el('span', '', 'meta');
  toolbar.append(search, statusFilter, countEl);

  const listWrap = el('div');

  function renderList() {
    const q = search.value.trim().toLowerCase();
    const visible = data.items.filter(it => {
      if (data.ui.space !== 'all' && it.space !== data.ui.space) return false;
      if (statusFilter.value === 'active' && it.status === 'done') return false;
      if (statusFilter.value !== 'all' && statusFilter.value !== 'active' && it.status !== statusFilter.value) return false;
      const subText = normalizeSubtasks(it.subtasks).map(s => s.text).join(' ');
      return !q || [it.title, it.notes, it.url, spaceMap[it.space]?.label, it.priority, subText].filter(Boolean).join(' ').toLowerCase().includes(q);
    });
    const activeSpaceName = data.ui.space === 'all' ? 'all spaces' : (spaceMap[data.ui.space]?.label || data.ui.space);
    countEl.textContent = `${visible.length} of ${data.items.length} items (${activeSpaceName})`;

    if (!visible.length) {
      listWrap.replaceChildren(el('p', 'Nothing here yet. Dump messy work above or switch space filter.', 'meta'));
      return;
    }

    const scroll = el('div', '', 'scroll');
    const tbl = el('table');
    const thead = el('thead');
    const hr = el('tr');
    for (const h of ['Priority', 'Task & Sub-tasks', 'Niche Space', 'Status', 'Due', 'Notes', 'Actions']) hr.append(el('th', h));
    thead.append(hr);
    const tbody = el('tbody');

    for (const it of visible) {
      it.subtasks = normalizeSubtasks(it.subtasks);
      const isExpanded = Boolean(data.ui.expanded[it.id]);
      const drawerId = 'ws-sub-' + it.id;

      const tr = el('tr');

      // Priority inline selector
      const priTd = el('td');
      const itemPriSel = el('select', '', 'inline-select');
      itemPriSel.setAttribute('aria-label', 'Priority for ' + it.title);
      for (const p of ['P1', 'P2', 'P3', 'P4']) {
        const o = el('option', p);
        o.value = p;
        itemPriSel.append(o);
      }
      itemPriSel.value = it.priority || 'P2';
      itemPriSel.addEventListener('change', () => {
        it.priority = itemPriSel.value;
        saveWorkspace(data);
      });
      priTd.append(itemPriSel);
      tr.append(priTd);

      // Title + URL + inline collapsible sub-tasks toggle
      const titleTd = el('td');
      const titleStrong = el('strong', it.title, it.status === 'done' ? 'study-done' : '');
      titleTd.append(titleStrong);
      if (it.url) {
        const a = el('a', 'Open ↗');
        a.href = it.url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        titleTd.append(' ', a);
      }

      const subBar = el('div');
      subBar.style.display = 'flex';
      subBar.style.alignItems = 'center';
      subBar.style.gap = '6px';
      subBar.style.flexWrap = 'wrap';
      subBar.style.marginTop = '6px';

      const subDone = it.subtasks.filter(s => s.done).length;
      const subTotal = it.subtasks.length;
      const toggleLabel = subTotal
        ? `${isExpanded ? '▾' : '▸'} Sub-tasks (${subDone}/${subTotal})`
        : `${isExpanded ? '▾' : '▸'} + Sub-tasks`;
      const subToggle = el('button', toggleLabel, 'chip');
      subToggle.type = 'button';
      subToggle.style.padding = '3px 9px';
      subToggle.style.fontSize = '0.73rem';
      subToggle.setAttribute('aria-expanded', String(isExpanded));
      subToggle.setAttribute('aria-controls', drawerId);
      subToggle.addEventListener('click', () => {
        if (data.ui.expanded[it.id]) delete data.ui.expanded[it.id];
        else data.ui.expanded[it.id] = true;
        saveWorkspace(data);
        preserveScroll(() => renderList());
      });
      subBar.append(subToggle);

      if (subTotal > 0) {
        const pct = Math.round((subDone / subTotal) * 100);
        const badge = el('span', `${pct}%`, subDone === subTotal ? 'pill done' : 'pill');
        subBar.append(badge);
      }
      titleTd.append(subBar);
      tr.append(titleTd);

      // Niche space selector
      const spTd = el('td');
      const spSel = el('select', '', 'inline-select');
      spSel.setAttribute('aria-label', 'Space for ' + it.title);
      for (const sp of nicheSpaces) {
        const o = el('option', `${sp.icon} ${sp.label}`);
        o.value = sp.id;
        spSel.append(o);
      }
      spSel.value = it.space;
      spSel.addEventListener('change', () => {
        it.space = spSel.value;
        saveWorkspace(data);
        preserveScroll(() => { renderSummaryCards(); renderList(); });
      });
      spTd.append(spSel);
      tr.append(spTd);

      // Status selector
      const stTd = el('td');
      const stSel = el('select', '', 'inline-select');
      stSel.setAttribute('aria-label', 'Status for ' + it.title);
      for (const [v, l] of workStatuses) {
        const o = el('option', l);
        o.value = v;
        stSel.append(o);
      }
      stSel.value = it.status;
      stSel.addEventListener('change', () => {
        it.status = stSel.value;
        saveWorkspace(data);
        preserveScroll(() => { renderSummaryCards(); renderList(); updateClearDone(); });
      });
      stTd.append(stSel);
      tr.append(stTd);

      // Due date inline input
      const dueTd = el('td');
      const dueIn = el('input');
      dueIn.type = 'date';
      dueIn.value = it.due || '';
      dueIn.style.maxWidth = '142px';
      dueIn.setAttribute('aria-label', 'Due date for ' + it.title);
      dueIn.addEventListener('change', () => {
        it.due = dueIn.value;
        saveWorkspace(data);
        renderSummaryCards();
      });
      dueTd.append(dueIn);
      tr.append(dueTd);

      // Notes inline input
      const noteTd = el('td');
      const noteIn = el('input');
      noteIn.type = 'text';
      noteIn.value = it.notes || '';
      noteIn.placeholder = 'Next action / context…';
      noteIn.setAttribute('aria-label', 'Notes for ' + it.title);
      noteIn.addEventListener('change', () => {
        it.notes = noteIn.value.trim();
        saveWorkspace(data);
      });
      noteTd.append(noteIn);
      tr.append(noteTd);

      // Remove action
      const actTd = el('td');
      const delBtn = el('button', 'Remove', 'danger-quiet');
      delBtn.type = 'button';
      delBtn.addEventListener('click', () => {
        data.items = data.items.filter(x => x.id !== it.id);
        delete data.ui.expanded[it.id];
        saveWorkspace(data);
        preserveScroll(() => { renderSummaryCards(); renderList(); updateClearDone(); });
      });
      actTd.append(delBtn);
      tr.append(actTd);

      tbody.append(tr);

      // Collapsible inline sub-task checklist drawer row
      if (isExpanded) {
        const expTr = el('tr', '', 'event-expansion');
        expTr.id = drawerId;
        const expTd = el('td');
        expTd.colSpan = 7;

        const drawer = el('div');
        drawer.style.padding = '12px 16px';

        if (subTotal > 0) {
          const pct = Math.round((subDone / subTotal) * 100);
          const progWrap = el('div', '', 'progress-wrap');
          const progMeta = el('div', '', 'progress-meta');
          progMeta.append(el('span', 'Sub-task checklist'), el('span', `${subDone} of ${subTotal} completed (${pct}%)`));
          const progTrack = el('div', '', 'progress-track');
          const progFill = el('div', '', 'progress-fill');
          progFill.style.width = `${pct}%`;
          progTrack.append(progFill);
          progWrap.append(progMeta, progTrack);
          drawer.append(progWrap);

          const ul = el('ul');
          ul.style.listStyle = 'none';
          ul.style.padding = '0';
          ul.style.margin = '8px 0';
          ul.style.display = 'grid';
          ul.style.gap = '6px';

          it.subtasks.forEach((st, idx) => {
            const li = el('li');
            li.style.display = 'flex';
            li.style.alignItems = 'center';
            li.style.justifyContent = 'space-between';
            li.style.gap = '8px';
            li.style.padding = '6px 10px';
            li.style.background = '#fff';
            li.style.border = '1px solid var(--line)';
            li.style.borderRadius = '9px';

            const lbl = el('label');
            lbl.style.display = 'flex';
            lbl.style.alignItems = 'center';
            lbl.style.gap = '8px';
            lbl.style.flex = '1';
            lbl.style.minWidth = '0';
            lbl.style.cursor = 'pointer';

            const cb = el('input');
            cb.type = 'checkbox';
            cb.checked = Boolean(st.done);
            cb.setAttribute('aria-label', 'Toggle sub-task ' + st.text);
            cb.addEventListener('change', () => {
              st.done = cb.checked;
              saveWorkspace(data);
              preserveScroll(() => { renderSummaryCards(); renderList(); });
            });

            const txt = el('span', st.text, st.done ? 'study-done' : '');
            lbl.append(cb, txt);

            const rmSub = el('button', '×', 'danger-quiet');
            rmSub.type = 'button';
            rmSub.setAttribute('aria-label', 'Remove sub-task ' + st.text);
            rmSub.addEventListener('click', () => {
              it.subtasks.splice(idx, 1);
              saveWorkspace(data);
              preserveScroll(() => { renderSummaryCards(); renderList(); });
            });

            li.append(lbl, rmSub);
            ul.append(li);
          });
          drawer.append(ul);
        } else {
          const emptySub = el('p', 'No sub-tasks yet. Break this item down into concrete steps below.', 'meta');
          emptySub.style.margin = '0 0 8px';
          drawer.append(emptySub);
        }

        const subForm = el('form', '', 'cc-inline');
        subForm.style.margin = '6px 0 0';
        const subInput = el('input');
        subInput.type = 'text';
        subInput.placeholder = 'Add sub-task step…';
        subInput.setAttribute('aria-label', 'Add sub-task for ' + it.title);
        const subAddBtn = el('button', '+ Add step', 'primary');
        subAddBtn.type = 'submit';
        subForm.append(subInput, subAddBtn);
        subForm.addEventListener('submit', e => {
          e.preventDefault();
          const lines = subInput.value.split(/\r?\n/).map(s => s.replace(/^[-*•]\s*/, '').trim()).filter(Boolean);
          if (!lines.length) return;
          for (const line of lines) it.subtasks.push({text: line, done: false});
          subInput.value = '';
          saveWorkspace(data);
          preserveScroll(() => { renderSummaryCards(); renderList(); });
        });
        drawer.append(subForm);

        expTd.append(drawer);
        expTr.append(expTd);
        tbody.append(expTr);
      }
    }

    tbl.append(thead, tbody);
    scroll.append(tbl);
    listWrap.replaceChildren(scroll);
  }

  search.addEventListener('input', () => {
    data.ui.q = search.value;
    saveWorkspace(data);
    renderList();
  });
  statusFilter.addEventListener('change', () => {
    data.ui.status = statusFilter.value;
    saveWorkspace(data);
    renderList();
  });

  renderList();
  panel.append(head, intro, cardsWrap, form, bulkBox, toolbar, listWrap);
}

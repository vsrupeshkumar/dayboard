const WORKSPACE_KEY = 'dayboard-workspace-v1';

export const nicheSpaces = [
  {id:'hackathons', label:'Hackathons & Sprints', icon:'◷', keywords:/hackathon|devpost|unstop|hack2skill|submission|pitch|demo|ppt/i},
  {id:'open-source', label:'Open Source & PRs', icon:'◇', keywords:/gsoc|pr\b|pull request|issue|repo|github|gitlab|foss|outreachy|lfx|opencode/i},
  {id:'hiring', label:'Hiring, PPO & Internships', icon:'💼', keywords:/intern|ppo|fte|resume|interview|oa\b|coding test|hiring|referral|linkedin/i},
  {id:'research', label:'Research & Papers', icon:'✍', keywords:/paper|arxiv|ieee|neurips|icml|experiment|benchmark|dataset|ablation|citation/i},
  {id:'security', label:'Bug Bounty & Security', icon:'◈', keywords:/bounty|cve|vuln|xss|idor|ssrf|pentest|ctf|audit|juspay/i},
  {id:'study', label:'College & DSA', icon:'▤', keywords:/dsa|leetcode|exam|assignment|semester|cgpa|lab|quiz|syllabus|college/i},
  {id:'social', label:'Social & Content', icon:'✎', keywords:/tweet|thread|post|blog|youtube|video|content|newsletter|x\.com/i},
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

function loadWorkspace() {
  try {
    const raw = JSON.parse(localStorage.getItem(WORKSPACE_KEY) || '{}');
    return {
      items: Array.isArray(raw.items) ? raw.items : [],
      ui: raw.ui && typeof raw.ui === 'object' ? raw.ui : {space:'all', status:'active', q:''}
    };
  } catch {
    return {items:[], ui:{space:'all', status:'active', q:''}};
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
    }
    lines.push('');
  }
  return lines.join('\n');
}

export function showWorkspace(panel) {
  const data = loadWorkspace();
  const spaceMap = Object.fromEntries(nicheSpaces.map(s => [s.id, s]));

  const head = el('div', '', 'section-head');
  head.append(el('h2', 'Workspaces & Messy Work Inbox'));
  const headActions = el('div', '', 'panel-actions');
  const mdBtn = el('button', 'Export Markdown');
  mdBtn.type = 'button';
  mdBtn.addEventListener('click', () => {
    const blob = new Blob([toMarkdown(data.items)], {type:'text/markdown;charset=utf-8'});
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'dayboard-workspace.md';
    a.click();
  });
  headActions.append(mdBtn);
  head.append(headActions);

  const intro = el('p', 'Drop any messy notes, links, or tasks here. Dayboard auto-routes them into progressive niche spaces so you never need Notion.');

  // Quick messy-work capture form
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
      id: 'ws-' + (typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : Date.now()),
      title: cleanTitle,
      space,
      priority: priSel.value || 'P2',
      status: 'inbox',
      due,
      url,
      notes: '',
      createdAt: Date.now()
    });
    saveWorkspace(data);
    preserveScroll(() => { panel.replaceChildren(); showWorkspace(panel); });
  });

  // Niche space chips
  const chipBar = el('div', '', 'chip-bar');
  const allChip = el('button', `All (${data.items.length})`, 'chip');
  allChip.type = 'button';
  allChip.setAttribute('aria-pressed', String(data.ui.space === 'all'));
  allChip.addEventListener('click', () => {
    data.ui.space = 'all';
    saveWorkspace(data);
    preserveScroll(() => { panel.replaceChildren(); showWorkspace(panel); });
  });
  chipBar.append(allChip);

  for (const sp of nicheSpaces) {
    const cnt = data.items.filter(it => it.space === sp.id && it.status !== 'done').length;
    const chip = el('button', `${sp.icon} ${sp.label} (${cnt})`, 'chip');
    chip.type = 'button';
    chip.setAttribute('aria-pressed', String(data.ui.space === sp.id));
    chip.addEventListener('click', () => {
      data.ui.space = sp.id;
      saveWorkspace(data);
      preserveScroll(() => { panel.replaceChildren(); showWorkspace(panel); });
    });
    chipBar.append(chip);
  }

  // Filter toolbar
  const toolbar = el('div', '', 'toolbar');
  const search = el('input');
  search.type = 'search';
  search.value = data.ui.q || '';
  search.placeholder = 'Filter messy work, notes, or links…';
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
      return !q || [it.title, it.notes, it.url, spaceMap[it.space]?.label, it.priority].filter(Boolean).join(' ').toLowerCase().includes(q);
    });
    countEl.textContent = `${visible.length} of ${data.items.length} items`;

    if (!visible.length) {
      listWrap.replaceChildren(el('p', 'Nothing here yet. Dump any messy work above to auto-organize it.', 'meta'));
      return;
    }

    const tbl = el('table');
    const thead = el('thead');
    const hr = el('tr');
    for (const h of ['Priority', 'Task / Messy Item', 'Niche Space', 'Status', 'Due', 'Notes', 'Actions']) hr.append(el('th', h));
    thead.append(hr);
    const tbody = el('tbody');

    for (const it of visible) {
      const tr = el('tr');
      tr.append(el('td', it.priority || 'P2'));

      const titleTd = el('td');
      titleTd.append(el('strong', it.title));
      if (it.url) {
        const a = el('a', 'Open ↗');
        a.href = it.url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        titleTd.append(' ', a);
      }
      tr.append(titleTd);

      const spTd = el('td');
      const spSel = el('select');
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
        preserveScroll(() => { panel.replaceChildren(); showWorkspace(panel); });
      });
      spTd.append(spSel);
      tr.append(spTd);

      const stTd = el('td');
      const stSel = el('select');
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
        renderList();
      });
      stTd.append(stSel);
      tr.append(stTd);

      tr.append(el('td', it.due || '—'));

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

      const actTd = el('td');
      const delBtn = el('button', 'Remove', 'danger-quiet');
      delBtn.type = 'button';
      delBtn.addEventListener('click', () => {
        data.items = data.items.filter(x => x.id !== it.id);
        saveWorkspace(data);
        preserveScroll(() => { panel.replaceChildren(); showWorkspace(panel); });
      });
      actTd.append(delBtn);
      tr.append(actTd);

      tbody.append(tr);
    }

    tbl.append(thead, tbody);
    listWrap.replaceChildren(tbl);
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
  panel.append(head, intro, form, chipBar, toolbar, listWrap);
}

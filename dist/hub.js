// Hackathon explorer, calendar and personal dashboard.
// State lives in this browser's localStorage under 'dayboard-hub-v1'. Nothing is sent to a server.
import {hackathons} from './opportunities.js';
import {eventDetails} from './event-details.js';
import {participationFor} from './participation.js';
import {
  buildEvents, summarise, applyFilters, paginate, defaultFilters, hasActiveFilters, formatRemaining, isUrgent,
  toIcs, googleCalendarUrl, dueReminders, dayKey, eventsOnDay, overlappingPairs, eventColour, roleLabel, roleColour,
  toInstant, WEEK_MS, DAY_MS
} from './hub-logic.js';

const HUB_KEY = 'dayboard-hub-v1';
const WORKSPACE_KEY = 'dayboard-workspace-v1';
const PAGE_SIZE = 8;
const ZONE = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'; } catch { return 'UTC'; } })();

function load() {
  const base = {bookmarks:[],registered:[],presets:[],reminders:{},notified:{},reminderHours:24,filters:defaultFilters(),theme:'light'};
  try {
    const parsed = JSON.parse(localStorage.getItem(HUB_KEY) ?? '{}');
    if (parsed && typeof parsed === 'object') return {...base,...parsed,filters:{...base.filters,...(parsed.filters ?? {})}};
  } catch { /* private mode or corrupt data: start clean */ }
  return base;
}
const hub = load();
function save() { try { localStorage.setItem(HUB_KEY, JSON.stringify(hub)); } catch { /* quota or private mode */ } }

if (typeof document !== 'undefined' && document.documentElement) document.documentElement.dataset.theme = hub.theme === 'dark' ? 'dark' : 'light';

// ---- small DOM helpers -------------------------------------------------------
function el(tag, text = '', cls = '') {
  const n = document.createElement(tag);
  if (text) n.textContent = text;
  if (cls) n.className = cls;
  return n;
}
function btn(text, onClick, cls = 'ghost', label) {
  const b = el('button', text, cls);
  b.type = 'button';
  if (label) b.setAttribute('aria-label', label);
  b.addEventListener('click', onClick);
  return b;
}
function field(labelText, control) {
  const wrap = el('label', '', 'hub-field');
  wrap.append(el('span', labelText, 'hub-field-label'), control);
  return wrap;
}
function select(options, value, onChange, label) {
  const s = el('select');
  s.setAttribute('aria-label', label);
  for (const [v, t] of options) {
    const o = el('option', t);
    o.value = v;
    s.append(o);
  }
  s.value = value;
  s.addEventListener('change', () => onChange(s.value));
  return s;
}
function pill(text, cls = '') { return el('span', text, `hub-pill ${cls}`.trim()); }
function fmtTime(ms, zone = ZONE) {
  return new Intl.DateTimeFormat('en-GB', {timeZone: zone, dateStyle: 'medium', timeStyle: 'short'}).format(new Date(ms));
}
function fmtDate(ms, zone = ZONE) {
  return new Intl.DateTimeFormat('en-GB', {timeZone: zone, weekday: 'short', day: 'numeric', month: 'short', year: 'numeric'}).format(new Date(ms));
}

// ---- countdown ticker (one interval, cleared when the view changes) ------------
let ticker = null;
function stopTicker() { if (ticker) { clearInterval(ticker); ticker = null; } }
function startTicker(root) {
  stopTicker();
  const tick = () => {
    const now = Date.now();
    for (const node of root.querySelectorAll('[data-end]')) {
      const end = Number(node.dataset.end);
      const ms = end - now;
      node.textContent = ms > 0 ? formatRemaining(ms) + ' left' : 'Closed';
      node.classList.toggle('urgent', isUrgent(end, now));
    }
  };
  tick();
  ticker = setInterval(tick, 1000);
}

// ---- data -------------------------------------------------------------------
function readBinnedHackathonIds() {
  try {
    const raw = JSON.parse(localStorage.getItem('dayboard-opportunities-local-v1') ?? '{}');
    const bins = Array.isArray(raw.binIds) ? raw.binIds : [];
    return new Set(bins.filter(id => typeof id === 'string' && id.startsWith('hack:')).map(id => id.slice(5)));
  } catch { return new Set(); }
}

function moveHackathonToBin(id) {
  try {
    const raw = JSON.parse(localStorage.getItem('dayboard-opportunities-local-v1') ?? '{}');
    const data = raw && typeof raw === 'object' ? raw : {};
    const uid = 'hack:' + id;
    const bins = Array.isArray(data.binIds) ? data.binIds : [];
    if (!bins.includes(uid)) data.binIds = [...bins, uid];
    if (Array.isArray(data.futureIds)) data.futureIds = data.futureIds.filter(x => x !== uid);
    localStorage.setItem('dayboard-opportunities-local-v1', JSON.stringify(data));
  } catch { /* ignore */ }
}

function readWorkspaceItems() {
  try {
    if (typeof localStorage === 'undefined') return [];
    const raw = JSON.parse(localStorage.getItem(WORKSPACE_KEY) ?? '{}');
    return Array.isArray(raw?.items) ? raw.items : [];
  } catch { return []; }
}

function workspaceCalendarEvents() {
  const events = [];
  const wsById = {};
  for (const item of readWorkspaceItems()) {
    if (!item || item.status === 'done') continue;
    const due = typeof item.due === 'string' ? item.due.trim() : '';
    if (!/^\d{4}-\d{2}-\d{2}$/.test(due)) continue;
    const [y, m, d] = due.split('-').map(Number);
    const check = new Date(Date.UTC(y, m - 1, d));
    if (check.getUTCFullYear() !== y || check.getUTCMonth() !== m - 1 || check.getUTCDate() !== d) continue;
    const ms = toInstant(due, true);
    if (!Number.isFinite(ms)) continue;
    const itemId = item.id != null ? String(item.id) : String(item.title || 'item');
    const title = String(item.title || 'Untitled item').trim();
    const hackId = 'ws:' + itemId;
    const ev = {
      hackId,
      hackTitle: 'Workspace: ' + title,
      role: 'subDeadline',
      colour: roleColour.subDeadline,
      label: 'Workspace due',
      start: ms,
      end: ms
    };
    events.push(ev);
    wsById[hackId] = {item, event: ev};
  }
  return {events, wsById};
}

function snapshot(now = Date.now()) {
  const binned = readBinnedHackathonIds();
  const visible = hackathons.filter(h => !binned.has(h.id));
  const hackEvents = buildEvents(visible);
  const summaries = summarise(visible, hackEvents, eventDetails, now);
  const ws = workspaceCalendarEvents();
  const events = [...hackEvents, ...ws.events].sort((a, b) => a.start - b.start || a.hackTitle.localeCompare(b.hackTitle));
  return {events, summaries, byId: Object.fromEntries(summaries.map(s => [s.id, s])), wsById: ws.wsById};
}

function pageHead(title, intro) {
  const head = el('header', '', 'hub-head');
  head.append(el('h2', title));
  if (intro) head.append(el('p', intro, 'hub-intro'));
  return head;
}

function themeToggle() {
  const isDark = hub.theme === 'dark';
  return btn(isDark ? 'Light mode' : 'Dark mode', () => {
    hub.theme = isDark ? 'light' : 'dark';
    document.documentElement.dataset.theme = hub.theme;
    save();
    rerender();
  }, 'ghost hub-theme', 'Switch colour theme');
}

let rerender = () => {};

// ---- reminders ----------------------------------------------------------------
function checkReminders(events) {
  const now = Date.now();
  const due = dueReminders(events, hub.reminders, hub.notified, now, hub.reminderHours * 3600000);
  if (!due.length) return null;
  const note = el('div', '', 'hub-banner');
  for (const e of due) {
    hub.notified[`${e.hackId}|${e.role}|${e.start}`] = now;
    note.append(el('p', `Reminder: ${e.label} for ${e.hackTitle} is ${e.start > now ? 'starting' : 'ending'} at ${fmtTime(e.start > now ? e.start : e.end)} (your time).`));
    if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
      new Notification('Dayboard reminder', {body: `${e.label}: ${e.hackTitle}`});
    }
  }
  save();
  return note;
}

function reminderControls() {
  const box = el('div', '', 'hub-settings');
  box.append(el('strong', 'Reminders'));
  box.append(field('Remind me before', select(
    [['1','1 hour'],['24','24 hours'],['72','3 days']], String(hub.reminderHours),
    v => { hub.reminderHours = Number(v); save(); }, 'Reminder interval'
  )));
  if (typeof Notification !== 'undefined') {
    const state = Notification.permission;
    const b = btn(state === 'granted' ? 'Browser alerts on' : 'Allow browser alerts', async () => {
      if (Notification.permission !== 'granted') await Notification.requestPermission();
      rerender();
    }, 'ghost', 'Allow browser notifications');
    if (state === 'granted') b.disabled = true;
    box.append(b);
  }
  box.append(el('p', 'Reminders show when you open this site while the reminder window is open. They are not sent by email.', 'hub-note'));
  return box;
}

// ---- Explore ------------------------------------------------------------------
export function showExplore(panel) {
  stopTicker();
  const f = hub.filters;
  const page = el('section', '', 'hub-page');
  page.append(pageHead('Explore hackathons',
    'Combine filters, save a combination, and sort by deadline. "Not listed" means the repository has no data for that field, so filters can\'t match it.'));
  const top = el('div', '', 'hub-toolbar');
  top.append(themeToggle());
  page.append(top);

  const {summaries} = snapshot();
  const kinds = [...new Set(summaries.map(s => s.kind).filter(k => k !== 'Not listed'))];
  const orgs = [...new Set(summaries.map(s => s.platform))];

  const bar = el('div', '', 'hub-searchbar');
  const search = el('input', '', 'hub-search');
  search.type = 'search';
  search.placeholder = 'Search title, platform, track, prize or note…';
  search.value = f.q;
  search.setAttribute('aria-label', 'Search hackathons');
  search.addEventListener('input', () => { f.q = search.value; hub.filters = f; save(); page_.reset(); results.refresh(); });
  bar.append(search);
  page.append(bar);

  const panelEl = el('div', '', 'hub-filters');
  panelEl.setAttribute('role', 'group');
  panelEl.setAttribute('aria-label', 'Filters');

  const chipRow = (title, options, key) => {
    const row = el('div', '', 'hub-chip-row');
    row.append(el('span', title, 'hub-field-label'));
    for (const [value, text] of options) {
      const active = f[key].includes(value);
      const c = btn(text, () => {
        f[key] = active ? f[key].filter(v => v !== value) : [...f[key], value];
        save(); page_.reset(); rebuildFilters(); results.refresh();
      }, active ? 'chip on' : 'chip');
      c.setAttribute('aria-pressed', String(active));
      row.append(c);
    }
    return row;
  };
  const setAndRefresh = key => v => { f[key] = v; save(); page_.reset(); results.refresh(); };
  const inputFor = (key, label) => {
    const i = el('input', '', 'hub-text');
    i.type = 'text';
    i.value = f[key];
    i.setAttribute('aria-label', label);
    i.placeholder = label;
    i.addEventListener('input', () => { f[key] = i.value; save(); page_.reset(); results.refresh(); });
    return i;
  };

  const page_ = {reset: () => { pageNo = 1; }};
  let pageNo = 1;

  function rebuildFilters() {
    panelEl.replaceChildren();
    panelEl.append(
      chipRow('Timing', [
        ['upcoming','Upcoming'], ['ongoing','Ongoing now'], ['regOpen','Registration open'],
        ['closingSoon','Registration closing in 7 days'], ['submitSoon','Submission due in 7 days']
      ], 'timing'),
      chipRow('Mode', [['Online','Online'],['Offline','Offline'],['Hybrid','Hybrid']], 'mode'),
    );
    const grid = el('div', '', 'hub-field-grid');
    grid.append(
      field('Cost', select([['','Any'],['Free','Free'],['Paid','Paid']], f.cost, setAndRefresh('cost'), 'Cost')),
      field('Participation', select([['','Any'],['Individual','Individual'],['Team','Team']], f.team, setAndRefresh('team'), 'Individual or team')),
      field('Student eligibility', select([['','Any'],['Open','Open to students'],['Working professionals only','Working professionals only']], f.students, setAndRefresh('students'), 'Student eligibility')),
      field('Software or hardware', select([['','Any'],['Software','Software'],['Hardware','Hardware'],...kinds.map(k => [k,k])].filter((v,i,a) => a.findIndex(x => x[0] === v[0]) === i), f.kind, setAndRefresh('kind'), 'Software or hardware')),
      field('Country, state or city', inputFor('location', 'e.g. India, Chennai')),
      field('Organiser or platform', inputFor('organiser', 'e.g. Unstop')),
      field('Sort by', select([['deadline','Next deadline'],['start','Start date'],['title','Name']], f.sort, setAndRefresh('sort'), 'Sort'))
    );
    const prize = el('label', '', 'hub-check');
    const box = el('input'); box.type = 'checkbox'; box.checked = f.prizeOnly;
    box.addEventListener('change', () => { f.prizeOnly = box.checked; save(); page_.reset(); results.refresh(); });
    prize.append(box, document.createTextNode(' Only show hackathons with a listed prize pool'));
    const actions = el('div', '', 'hub-actions');
    actions.append(
      btn('Clear all filters', () => {
        Object.assign(f, defaultFilters(), {sort: f.sort});
        save(); page_.reset(); rebuildFilters(); search.value = ''; results.refresh();
      }, 'ghost', 'Clear all filters'),
      el('span', hasActiveFilters(f) ? 'Filters active' : 'No filters active', 'hub-note')
    );
    panelEl.append(grid, prize, actions, presetBar());
    void orgs;
  }

  function presetBar() {
    const bar2 = el('div', '', 'hub-presets');
    bar2.append(el('strong', 'Saved combinations'));
    const name = el('input', '', 'hub-text');
    name.placeholder = 'Name this combination';
    name.setAttribute('aria-label', 'Name for saved filter combination');
    const save1 = btn('Save combination', () => {
      const label = name.value.trim();
      if (!label) { name.focus(); return; }
      hub.presets = [...hub.presets.filter(p => p.name !== label), {name: label, filters: {...f}}].slice(-12);
      save(); rebuildFilters();
    }, 'primary', 'Save current filters as a combination');
    bar2.append(name, save1);
    for (const p of hub.presets) {
      const chip = el('span', '', 'hub-preset');
      chip.append(btn(p.name, () => {
        Object.assign(f, defaultFilters(), p.filters);
        save(); page_.reset(); rebuildFilters(); search.value = f.q; results.refresh();
      }, 'chip', `Apply saved combination ${p.name}`));
      chip.append(btn('×', () => {
        hub.presets = hub.presets.filter(x => x.name !== p.name); save(); rebuildFilters();
      }, 'ghost', `Delete saved combination ${p.name}`));
      bar2.append(chip);
    }
    if (!hub.presets.length) bar2.append(el('span', 'None yet. Set some filters, name them, and save.', 'hub-note'));
    return bar2;
  }

  const results = (() => {
    const region = el('div', '', 'hub-results');
    region.setAttribute('aria-live', 'polite');
    const render = () => {
      const now = Date.now();
      const all = snapshot(now).summaries;
      const list = applyFilters(all, f, now);
      const pg = paginate(list, pageNo, PAGE_SIZE);
      pageNo = pg.page;
      region.replaceChildren();
      region.append(el('p', `${pg.total} of ${all.length} tracked hackathons`, 'hub-count'));
      if (!list.length) {
        region.append(el('div', hasActiveFilters(f)
          ? 'No hackathons match all of these filters. Remove one, or clear all filters.'
          : 'No hackathons are tracked yet.', 'hub-empty'));
        return;
      }
      const grid = el('div', '', 'hub-grid');
      for (const s of pg.items) grid.append(card(s, now));
      region.append(grid);
      if (pg.pages > 1) {
        const nav = el('nav', '', 'hub-pager');
        nav.setAttribute('aria-label', 'Pages');
        nav.append(
          btn('← Previous', () => { pageNo = Math.max(1, pageNo - 1); render(); }, 'ghost', 'Previous page'),
          el('span', `Page ${pg.page} of ${pg.pages}`),
          btn('Next →', () => { pageNo = Math.min(pg.pages, pageNo + 1); render(); }, 'ghost', 'Next page')
        );
        nav.querySelectorAll('button')[0].disabled = pg.page === 1;
        nav.querySelectorAll('button')[1].disabled = pg.page === pg.pages;
        region.append(nav);
      }
    };
    return {node: region, refresh: render, render};
  })();

  function card(s, now) {
    const c = el('article', '', 'hub-card');
    const top = el('div', '', 'hub-card-top');
    top.append(pill(s.mode, 'mode'), pill(s.platform, 'org'));
    if (s.timing.regOpen) top.append(pill('Registration open', 'open'));
    if (s.timing.ongoing) top.append(pill('Ongoing', 'live'));
    if (s.timing.closingSoon) top.append(pill('Closing soon', 'warn'));
    c.append(top);
    const h = el('h3', '', 'hub-card-title');
    const a = el('a', s.title); a.href = s.source || '#calendar'; if (s.source) { a.target = '_blank'; a.rel = 'noopener'; }
    h.append(a);
    c.append(h);
    const meta = el('dl', '', 'hub-meta');
    const row = (k, v) => { meta.append(el('dt', k), el('dd', v)); };
    row('Location', s.location);
    row('Participation', s.team + (s.teamSize ? ` (${s.teamSize})` : ''));
    row('Eligibility', s.students);
    row('Prize pool', s.prize || 'Not listed');
    row('Next deadline', s.nextDeadline ? fmtDate(s.nextDeadline) : 'None listed');
    c.append(meta);
    if (s.nextDeadline) {
      const cd = el('p', '', 'hub-countdown');
      cd.dataset.end = String(s.nextDeadline);
      c.append(cd);
    }
    const acts = el('div', '', 'hub-card-actions');
    const saved = hub.bookmarks.includes(s.id);
    acts.append(btn(saved ? 'Saved ★' : 'Save ☆', () => {
      hub.bookmarks = saved ? hub.bookmarks.filter(x => x !== s.id) : [...hub.bookmarks, s.id];
      save(); results.refresh();
    }, saved ? 'chip on' : 'chip', `${saved ? 'Remove' : 'Save'} ${s.title}`));
    acts.append(btn('View on calendar', () => { location.hash = `calendar/${s.id}`; }, 'ghost', `Show ${s.title} on calendar`));
    acts.append(btn('Move to bin', () => {
      moveHackathonToBin(s.id);
      results.refresh();
    }, 'ghost', `Move ${s.title} to bin`));
    c.append(acts);
    return c;
  }

  panelEl.addEventListener('keydown', () => {});
  rebuildFilters();
  page.append(panelEl, results.node);
  panel.append(page);
  results.render();
  startTicker(page);
  rerender = () => { panel.replaceChildren(); showExplore(panel); };
}

// ---- Calendar -----------------------------------------------------------------
const calState = {view:'month', y: new Date().getUTCFullYear(), m: new Date().getUTCMonth(), selected: null, roles: null};
const ALL_ROLES = Object.keys(roleLabel);
const isoOf = d => d.toISOString().slice(0, 10);
const todayKey = () => dayKey(Date.now(), ZONE);

function eventChip(e, now, onOpen) {
  const colour = eventColour(e, now);
  const b = btn(`${e.hackTitle}`, () => onOpen(e), `hub-event ${colour}`, `${e.label}: ${e.hackTitle}`);
  b.title = `${e.label} · ${e.hackTitle}`;
  return b;
}

export function showCalendar(panel, focusId) {
  stopTicker();
  const now = Date.now();
  const {events, byId, wsById} = snapshot(now);
  const page = el('section', '', 'hub-page');
  page.append(pageHead('Hackathon calendar', `Dates are shown in your time zone (${ZONE}). Organisers publish in India time, so times are converted for you.`));
  const reminder = checkReminders(events);
  if (reminder) page.append(reminder);

  const toolbar = el('div', '', 'hub-toolbar');
  const title = el('h3', '', 'hub-month');
  const navBtns = el('div', '', 'hub-nav');
  const moveBy = (n) => {
    if (calState.view === 'month') { const d = new Date(Date.UTC(calState.y, calState.m + n, 1)); calState.y = d.getUTCFullYear(); calState.m = d.getUTCMonth(); }
    else { const base = calState.selected ? new Date(calState.selected + 'T00:00:00Z') : new Date(); const step = calState.view === 'week' ? 7 : 1; base.setUTCDate(base.getUTCDate() + n * step); calState.selected = isoOf(base); calState.y = base.getUTCFullYear(); calState.m = base.getUTCMonth(); }
    draw();
  };
  navBtns.append(
    btn('Today', () => { const t = new Date(); calState.y = t.getUTCFullYear(); calState.m = t.getUTCMonth(); calState.selected = todayKey(); draw(); }, 'ghost', 'Go to today'),
    btn('‹ Previous', () => moveBy(-1), 'ghost', 'Previous'),
    btn('Next ›', () => moveBy(1), 'ghost', 'Next')
  );
  const views = el('div', '', 'hub-views');
  for (const [v, t] of [['month','Month'],['week','Week'],['day','Day'],['agenda','Agenda']]) {
    const b = btn(t, () => { calState.view = v; draw(); }, calState.view === v ? 'chip on' : 'chip', `${t} view`);
    b.setAttribute('aria-pressed', String(calState.view === v));
    views.append(b);
  }
  toolbar.append(navBtns, title, views, themeToggle());
  page.append(toolbar);

  const typeBar = el('div', '', 'hub-chip-row');
  typeBar.append(el('span', 'Show', 'hub-field-label'));
  calState.roles = calState.roles ?? new Set(ALL_ROLES);
  for (const role of ALL_ROLES) {
    const on = calState.roles.has(role);
    const c = btn(roleLabel[role], () => {
      if (on) calState.roles.delete(role); else calState.roles.add(role);
      draw();
    }, `chip type ${roleColour[role]} ${on ? 'on' : ''}`);
    c.setAttribute('aria-pressed', String(on));
    typeBar.append(c);
  }
  page.append(typeBar);

  const legend = el('div', '', 'hub-legend');
  for (const [k, t] of [['blue','Registration opens'],['green','Building period'],['orange','Upcoming submission'],['red','Deadline'],['purple','Evaluation or pitching'],['grey','Completed']]) {
    legend.append(el('span', t, `hub-legend-item ${k}`));
  }
  page.append(legend);

  const body = el('div', '', 'hub-cal-body');
  const detail = el('div', '', 'hub-detail');
  detail.setAttribute('aria-live', 'polite');
  page.append(body, detail);
  panel.append(page);

  const visible = () => events.filter(e => calState.roles.has(e.role));

  function openDetail(hackId, ev) {
    const wsEntry = wsById?.[hackId];
    if (wsEntry && !byId[hackId]) {
      const {item, event} = wsEntry;
      const targetEv = ev ?? event;
      detail.replaceChildren();
      const box = el('article', '', 'hub-detail-card');
      box.append(el('h3', targetEv.hackTitle));
      const meta = el('dl', '', 'hub-meta');
      const row = (k, v) => meta.append(el('dt', k), el('dd', v));
      row('Type', 'Workspace item');
      row('Niche space', item.space || 'ideas');
      row('Priority', item.priority || 'P2');
      row('Status', item.status || 'inbox');
      row('Due date', item.due || '—');
      if (item.notes) row('Notes', item.notes);
      if (Array.isArray(item.subtasks) && item.subtasks.length) {
        const doneCount = item.subtasks.filter(st => st && st.done).length;
        row('Sub-tasks', `${doneCount} / ${item.subtasks.length} done`);
      }
      box.append(meta);
      if (targetEv.end >= now) {
        const cd = el('p', 'Due in ', 'hub-countdown');
        const span = el('span', '', '');
        span.dataset.end = String(targetEv.end);
        cd.append(span);
        box.append(cd);
      }
      const actions = el('div', '', 'hub-card-actions');
      actions.append(btn('Open in Workspaces', () => { location.hash = 'workspace'; }, 'primary', 'Open Workspaces'));
      if (item.url) {
        const a = el('a', 'Open link ↗', 'button ghost');
        a.href = item.url; a.target = '_blank'; a.rel = 'noopener';
        actions.append(a);
      }
      const g = el('a', 'Add to Google Calendar ↗', 'button ghost');
      g.href = googleCalendarUrl(targetEv); g.target = '_blank'; g.rel = 'noopener';
      actions.append(g);
      actions.append(btn('Download .ics', () => downloadIcs([targetEv], `${item.id || 'workspace-item'}.ics`), 'ghost', `Download calendar file for ${targetEv.hackTitle}`));
      box.append(actions);
      detail.append(box);
      detail.scrollIntoView({block: 'nearest', behavior: 'smooth'});
      return;
    }

    const s = byId[hackId];
    if (!s) return;
    detail.replaceChildren();
    const box = el('article', '', 'hub-detail-card');
    box.append(el('h3', s.title));
    const who = participationFor(s.id);
    const whoBox = el('div', '', 'participation-box');
    whoBox.append(el('h4', 'Who can join'), el('p', who.text, 'participation-text'));
    if (who.min) whoBox.append(el('p', who.min, 'participation-min'));
    if (who.note) whoBox.append(el('p', who.note, 'hub-note'));
    if (who.source) { const a = el('a', 'Official rules ↗', 'hub-link'); a.href = who.source; a.target = '_blank'; a.rel = 'noopener'; whoBox.append(a); }
    box.append(whoBox);
    const meta = el('dl', '', 'hub-meta');
    const row = (k, v) => meta.append(el('dt', k), el('dd', v));
    row('Organiser', s.platform);
    row('Participation mode', s.mode);
    row('Location', s.location);
    row('Prize pool', s.prize || 'Not listed');
    row('Eligibility', s.students);
    row('Individual or team', s.team + (s.teamSize ? ` (${s.teamSize})` : ''));
    box.append(meta);
    const next = (ev && ev.end >= now) ? ev : s.events.find(e => e.end >= now);
    if (next) {
      const cd = el('p', next.start > now ? 'Starts in ' : 'Ends in ', 'hub-countdown');
      const span = el('span', '', ''); span.dataset.end = String(next.start > now ? next.start : next.end);
      cd.append(span);
      box.append(cd);
    }
    box.append(el('h4', 'Schedule (your time)'));
    const list = el('ol', '', 'hub-schedule');
    for (const e of s.events) {
      const li = el('li', '', `hub-schedule-item ${eventColour(e, now)}`);
      li.append(el('strong', e.label), el('span', `${fmtTime(e.start)}${e.end - e.start > 1000 ? ' → ' + fmtTime(e.end) : ''}`));
      list.append(li);
    }
    box.append(list);
    const gTitle = s.events.length ? s.events[0] : null;
    const actions = el('div', '', 'hub-card-actions');
    const saved = hub.bookmarks.includes(s.id);
    actions.append(btn(saved ? 'Saved ★' : 'Save ☆', () => { hub.bookmarks = saved ? hub.bookmarks.filter(x => x !== s.id) : [...hub.bookmarks, s.id]; save(); draw(); openDetail(hackId, ev); }, saved ? 'chip on' : 'chip', `${saved ? 'Remove' : 'Save'} ${s.title}`));
    const reg = hub.registered.includes(s.id);
    actions.append(btn(reg ? 'Registered ✓' : 'Mark as registered', () => { hub.registered = reg ? hub.registered.filter(x => x !== s.id) : [...hub.registered, s.id]; save(); draw(); openDetail(hackId, ev); }, reg ? 'chip on' : 'chip', `Mark ${s.title} as registered`));
    const rem = Boolean(hub.reminders[s.id]);
    actions.append(btn(rem ? 'Reminder on' : 'Remind me', () => { if (rem) delete hub.reminders[s.id]; else hub.reminders[s.id] = true; save(); openDetail(hackId, ev); }, rem ? 'chip on' : 'chip', `Toggle reminder for ${s.title}`));
    if (s.source) { const a = el('a', 'Register or open page ↗', 'button ghost'); a.href = s.source; a.target = '_blank'; a.rel = 'noopener'; actions.append(a); }
    if (gTitle) {
      const g = el('a', 'Add to Google Calendar ↗', 'button ghost'); g.href = googleCalendarUrl(ev ?? gTitle); g.target = '_blank'; g.rel = 'noopener';
      actions.append(g);
    }
    actions.append(btn('Download .ics', () => downloadIcs(s.events, `${s.id}.ics`), 'ghost', `Download calendar file for ${s.title}`));
    box.append(actions);
    const overlaps = overlappingPairs(s.events);
    if (overlaps.length) box.append(el('p', `${overlaps.length} overlapping period${overlaps.length > 1 ? 's' : ''} inside this hackathon.`, 'hub-note'));
    detail.append(box);
    detail.scrollIntoView({block: 'nearest', behavior: 'smooth'});
  }

  function eventRowLi(e) {
    const li = el('li', '', 'hub-agenda-item');
    const b = eventChip(e, now, ev => openDetail(ev.hackId, ev));
    li.append(b, el('span', `${fmtTime(e.start)}${e.end - e.start > 1000 ? ' → ' + fmtTime(e.end) : ''}`, 'hub-time'));
    return li;
  }

  function dayPanel(key) {
    const list = eventsOnDay(visible(), key, ZONE);
    const wrap = el('div', '', 'hub-day');
    wrap.append(el('h4', fmtDate(new Date(key + 'T12:00:00Z').getTime(), 'UTC')));
    if (!list.length) { wrap.append(el('p', 'Nothing scheduled on this day for the selected types.', 'hub-empty')); return wrap; }
    const pairs = overlappingPairs(list);
    if (pairs.length) wrap.append(el('p', `${pairs.length} overlapping pair${pairs.length > 1 ? 's' : ''} on this day. Each one is listed below.`, 'hub-warn'));
    const ul = el('ul', '', 'hub-agenda');
    for (const e of list) ul.append(eventRowLi(e));
    wrap.append(ul);
    return wrap;
  }

  function drawMonth() {
    title.textContent = new Intl.DateTimeFormat('en-GB', {month: 'long', year: 'numeric', timeZone: 'UTC'}).format(new Date(Date.UTC(calState.y, calState.m, 1)));
    const grid = el('div', '', 'hub-month-grid');
    grid.setAttribute('role', 'grid');
    for (const d of ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']) grid.append(el('div', d, 'hub-dow'));
    const first = new Date(Date.UTC(calState.y, calState.m, 1));
    const startDate = new Date(first.getTime() - first.getUTCDay() * DAY_MS);
    const today = todayKey();
    const vis = visible();
    for (let i = 0; i < 42; i++) {
      const d = new Date(startDate.getTime() + i * DAY_MS);
      const key = isoOf(d);
      const inMonth = d.getUTCMonth() === calState.m;
      const cell = el('button', '', `hub-cell${inMonth ? '' : ' other'}${key === today ? ' today' : ''}${calState.selected === key ? ' selected' : ''}`);
      cell.type = 'button';
      cell.setAttribute('aria-label', `${key}${eventsOnDay(vis, key, ZONE).length ? ', ' + eventsOnDay(vis, key, ZONE).length + ' events' : ''}`);
      cell.append(el('span', String(d.getUTCDate()), 'hub-daynum'));
      const dayEvents = eventsOnDay(vis, key, ZONE);
      for (const e of dayEvents.slice(0, 3)) {
        const chip = el('span', e.hackTitle, `hub-event-mini ${eventColour(e, now)}`);
        cell.append(chip);
      }
      if (dayEvents.length > 3) cell.append(el('span', `+${dayEvents.length - 3} more`, 'hub-more'));
      if (overlappingPairs(dayEvents).length) cell.append(el('span', 'overlap', 'hub-overlap'));
      cell.addEventListener('click', () => { calState.selected = key; draw(); });
      grid.append(cell);
    }
    body.replaceChildren(grid);
    if (calState.selected) body.append(dayPanel(calState.selected));
  }

  function drawWeek() {
    const base = new Date((calState.selected ?? todayKey()) + 'T00:00:00Z');
    const monday = new Date(base.getTime() - base.getUTCDay() * DAY_MS);
    title.textContent = `Week of ${fmtDate(monday.getTime(), 'UTC')}`;
    const week = el('div', '', 'hub-week');
    const vis = visible();
    for (let i = 0; i < 7; i++) {
      const d = new Date(monday.getTime() + i * DAY_MS);
      const key = isoOf(d);
      const col = el('div', '', `hub-week-col${key === todayKey() ? ' today' : ''}`);
      col.append(el('h4', fmtDate(d.getTime(), 'UTC')));
      const list = eventsOnDay(vis, key, ZONE);
      if (!list.length) col.append(el('p', 'No events', 'hub-empty'));
      for (const e of list) col.append(eventChip(e, now, ev => openDetail(ev.hackId, ev)));
      week.append(col);
    }
    body.replaceChildren(week);
  }

  function drawDay() {
    const key = calState.selected ?? todayKey();
    title.textContent = fmtDate(new Date(key + 'T12:00:00Z').getTime(), 'UTC');
    body.replaceChildren(dayPanel(key));
  }

  function drawAgenda() {
    title.textContent = 'Upcoming and ongoing';
    const list = visible().filter(e => e.end >= now).slice(0, 80);
    if (!list.length) { body.replaceChildren(el('p', 'No upcoming or ongoing events for the selected types.', 'hub-empty')); return; }
    const ul = el('ul', '', 'hub-agenda');
    let lastKey = '';
    for (const e of list) {
      const k = dayKey(e.start, ZONE);
      if (k !== lastKey) { ul.append(el('li', fmtDate(e.start), 'hub-agenda-day')); lastKey = k; }
      ul.append(eventRowLi(e));
    }
    body.replaceChildren(ul);
  }

  function draw() {
    if (calState.view === 'month') drawMonth();
    else if (calState.view === 'week') drawWeek();
    else if (calState.view === 'day') drawDay();
    else drawAgenda();
    if (calState.view !== 'month') { /* nav uses selected day */ }
    rerender = () => { panel.replaceChildren(); showCalendar(panel); };
    startTicker(page);
  }

  if (focusId && (byId[focusId] || wsById?.[focusId])) {
    const first = byId[focusId]
      ? (byId[focusId].events.find(e => e.end >= now) ?? byId[focusId].events[0])
      : wsById[focusId].event;
    if (first) {
      calState.selected = dayKey(first.start, ZONE);
      const d = new Date(calState.selected + 'T00:00:00Z');
      calState.y = d.getUTCFullYear(); calState.m = d.getUTCMonth();
      calState.view = 'month';
      queueMicrotask(() => openDetail(focusId, first));
    }
  }
  if (!calState.selected) calState.selected = todayKey();
  draw();
}

function downloadIcs(events, name) {
  const text = toIcs(events);
  const url = URL.createObjectURL(new Blob([text], {type: 'text/calendar;charset=utf-8'}));
  const a = document.createElement('a');
  a.href = url; a.download = name;
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// ---- Personal dashboard -----------------------------------------------------------
export function showPersonal(panel) {
  stopTicker();
  const now = Date.now();
  const {events, summaries, byId} = snapshot(now);
  const page = el('section', '', 'hub-page');
  page.append(pageHead('My hackathons', 'Your saved, registered and participating hackathons, with deadlines and conflicts. Everything stays in this browser.'));
  const reminder = checkReminders(events);
  if (reminder) page.append(reminder);

  const mine = new Set([...hub.bookmarks, ...hub.registered]);
  const saved = summaries.filter(s => hub.bookmarks.includes(s.id));
  const registered = summaries.filter(s => hub.registered.includes(s.id));
  const participating = registered.filter(s => s.timing.ongoing);
  const completed = summaries.filter(s => s.last != null && s.last < now && mine.has(s.id));
  const recommended = summaries
    .filter(s => (s.timing.regOpen || s.timing.upcoming) && !mine.has(s.id))
    .sort((a,b) => (a.nextDeadline ?? Infinity) - (b.nextDeadline ?? Infinity))
    .slice(0, 6);
  const mineEvents = events.filter(e => mine.has(e.hackId));
  const deadlines = mineEvents.filter(e => (e.role === 'regDeadline' || e.role === 'subDeadline') && e.end >= now).sort((a,b) => a.end - b.end);
  const building = mineEvents.filter(e => e.role === 'build' && e.start <= now && now <= e.end);
  const conflicts = overlappingPairs(mineEvents.filter(e => e.hackId !== undefined));

  const stats = el('div', '', 'hub-stats');
  const stat = (n, label) => { const c = el('div', '', 'hub-stat'); c.append(el('strong', String(n)), el('span', label)); stats.append(c); };
  stat(summaries.length, 'Tracked');
  stat(saved.length, 'Saved');
  stat(registered.length, 'Registered');
  stat(participating.length, 'Participating now');
  stat(completed.length, 'Completed');
  stat(summaries.length ? Math.round((registered.length / summaries.length) * 100) + '%' : '0%', 'Registered share');
  page.append(stats);

  const section = (title2, items, render, empty) => {
    const s = el('section', '', 'hub-panel');
    s.append(el('h3', title2));
    if (!items.length) s.append(el('p', empty, 'hub-empty'));
    else s.append(render());
    page.append(s);
  };
  const listOf = (rows) => {
    const ul = el('ul', '', 'hub-list');
    for (const s of rows) {
      const li = el('li', '', 'hub-list-item');
      li.append(el('strong', s.title));
      li.append(el('span', s.nextDeadline ? '' : 'No deadline listed', 'hub-meta-line'));
      if (s.nextDeadline) { const cd = el('span', '', 'hub-countdown'); cd.dataset.end = String(s.nextDeadline); li.append(cd); }
      li.append(btn('Open', () => { location.hash = `calendar/${s.id}`; }, 'ghost', `Open ${s.title} on calendar`));
      ul.append(li);
    }
    return ul;
  };

  section('Recommended for you', recommended, () => listOf(recommended), 'Open registrations appear here. Nothing to recommend right now.');
  section('Saved', saved, () => listOf(saved), 'Save a hackathon from Explore or the calendar to see it here.');
  section('Registered', registered, () => listOf(registered), 'Mark a hackathon as registered from the calendar detail panel.');
  section('Currently participating', participating, () => listOf(participating), 'Nothing you are registered for is running right now.');
  section('Upcoming deadlines', deadlines, () => {
    const ul = el('ul', '', 'hub-list');
    for (const e of deadlines.slice(0, 12)) {
      const li = el('li', '', 'hub-list-item');
      li.append(el('strong', e.hackTitle), el('span', `${e.label} · ${fmtTime(e.end)}`, 'hub-meta-line'));
      const cd = el('span', '', 'hub-countdown'); cd.dataset.end = String(e.end); li.append(cd);
      ul.append(li);
    }
    return ul;
  }, 'No saved or registered deadlines ahead.');
  section('Active development periods', building, () => {
    const ul = el('ul', '', 'hub-list');
    for (const e of building) { const li = el('li', '', 'hub-list-item'); li.append(el('strong', e.hackTitle), el('span', `${e.label} until ${fmtTime(e.end)}`, 'hub-meta-line')); ul.append(li); }
    return ul;
  }, 'No building period is running for your hackathons right now.');

  const pay = el('section', '', 'hub-panel');
  pay.append(el('h3', 'Payment history'));
  pay.append(el('p', 'No payment records. Dayboard does not take payments yet, so nothing is shown here.', 'hub-empty'));
  page.append(pay);

  section('Completed', completed, () => listOf(completed), 'No completed hackathons among your saved or registered ones yet.');

  section('Potential scheduling conflicts', conflicts, () => {
    const ul = el('ul', '', 'hub-list');
    const seen = new Set();
    for (const [a,b] of conflicts) {
      const key = [a.hackId,b.hackId].sort().join('|');
      if (seen.has(key)) continue; seen.add(key);
      const li = el('li', '', 'hub-list-item warn');
      li.append(el('strong', `${a.hackTitle} overlaps ${b.hackTitle}`), el('span', `${a.label} and ${b.label} share time. Check you can cover both.`, 'hub-meta-line'));
      ul.append(li);
    }
    return ul;
  }, 'No overlapping hackathon periods among your saved or registered hackathons.');

  page.append(reminderControls());
  panel.append(page);
  rerender = () => { panel.replaceChildren(); showPersonal(panel); };
  startTicker(page);
  void byId;
}

// Keyboard and screen readers: announce countdown changes politely only when a user asks for them, so the ticker stays silent.
export const hubRoutes = {explore: showExplore, calendar: showCalendar, personal: showPersonal};

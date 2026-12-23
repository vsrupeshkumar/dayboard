// Daily reminder: a pop-up on app open listing the day's practice tasks.
// Stored only in localStorage. Nothing here holds account credentials.

const REMINDER_KEY = 'dayboard-daily-reminder-v1';

export const reminderTasks = [
  {
    id: 'leetcode',
    title: 'LeetCode · daily problem',
    detail: 'Solve today\u2019s daily problem on each of your 5 LeetCode accounts.',
    accounts: 5,
    href: 'https://leetcode.com/problemset/',
  },
  {
    id: 'codeforces',
    title: 'Codeforces · practice',
    detail: 'Solve one problem on each of your 2 Codeforces accounts.',
    accounts: 2,
    href: 'https://codeforces.com/problemset',
  },
  {
    id: 'janestreet',
    title: 'Jane Street · puzzle',
    detail: 'Check the current Jane Street puzzle and work on it.',
    accounts: 1,
    href: 'https://www.janestreet.com/puzzles/current-puzzle/',
  },
];

const today = () => {
  const d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
};

const weekKey = () => {
  const d = new Date();
  const day = (d.getDay() + 6) % 7; // Monday = 0
  d.setDate(d.getDate() - day);
  return 'w' + d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
};

export function loadReminder() {
  try {
    const raw = JSON.parse(localStorage.getItem(REMINDER_KEY) || 'null');
    return {
      frequency: raw?.frequency === 'weekly' ? 'weekly' : 'daily',
      done: raw?.done && typeof raw.done === 'object' ? raw.done : {},
      lastShown: typeof raw?.lastShown === 'string' ? raw.lastShown : '',
      enabled: raw?.enabled !== false,
    };
  } catch {
    return { frequency: 'daily', done: {}, lastShown: '', enabled: true };
  }
}

export function saveReminder(state) {
  localStorage.setItem(REMINDER_KEY, JSON.stringify(state));
}

// The period key a task's completion is recorded under.
const periodKey = frequency => (frequency === 'weekly' ? weekKey() : today());

export function isDue(state, now = today()) {
  if (!state.enabled) return false;
  if (state.frequency === 'weekly') return state.lastShown !== weekKey();
  return state.lastShown !== now;
}

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') node.className = v;
    else if (k === 'text') node.textContent = v;
    else node.setAttribute(k, v);
  }
  for (const c of children) node.append(c);
  return node;
}

function renderPanel(state, onChange) {
  const key = periodKey(state.frequency);
  const list = el('ul', { class: 'reminder-list' });
  for (const task of reminderTasks) {
    const checked = state.done[task.id] === key;
    const box = el('input', { type: 'checkbox', 'data-task': task.id });
    if (checked) box.checked = true;
    box.addEventListener('change', () => {
      if (box.checked) state.done[task.id] = key;
      else delete state.done[task.id];
      saveReminder(state);
    });
    list.append(el('li', { class: checked ? 'reminder-done' : '' }, [
      el('label', {}, [
        box,
        el('strong', { text: task.title }),
        el('span', { class: 'reminder-detail', text: ' — ' + task.detail }),
        el('a', { href: task.href, target: '_blank', rel: 'noopener', text: 'open ↗' }),
      ]),
    ]));
  }
  const freq = el('select', { 'aria-label': 'Reminder frequency' });
  for (const [value, label] of [['daily', 'Every day'], ['weekly', 'Once a week']]) {
    const opt = el('option', { value, text: label });
    if (state.frequency === value) opt.selected = true;
    freq.append(opt);
  }
  freq.addEventListener('change', () => {
    state.frequency = freq.value;
    saveReminder(state);
    onChange(false, 'freq');
  });
  const enabled = el('input', { type: 'checkbox' });
  enabled.checked = state.enabled;
  enabled.addEventListener('change', () => {
    state.enabled = enabled.checked;
    saveReminder(state);
  });
  const close = el('button', { type: 'button', class: 'reminder-close', text: 'Done for now' });
  close.addEventListener('click', () => onChange(true));
  return el('div', { class: 'reminder-panel', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Daily reminder', tabindex: '-1' }, [
    el('h2', { text: 'Today\u2019s practice' }),
    el('p', { class: 'reminder-note', text: 'Tick each task as you finish it. Your progress is saved in this browser only.' }),
    list,
    el('div', { class: 'reminder-settings' }, [
      el('label', {}, [el('span', { text: 'Remind me ' }), freq]),
      el('label', {}, [enabled, el('span', { text: ' Show reminders' })]),
    ]),
    close,
  ]);
}

let activeClose = null;

function openPanel(state, markShown, triggerEl = null) {
  activeClose?.(false);
  document.querySelector('.reminder-overlay')?.remove();
  const overlay = el('div', { class: 'reminder-overlay' });
  const cleanup = (restoreFocus = true) => {
    document.removeEventListener('keydown', onKey);
    overlay.remove();
    if (activeClose === cleanup) activeClose = null;
    if (restoreFocus && triggerEl?.isConnected) {
      triggerEl.focus({ preventScroll: true });
    }
  };
  const onKey = (event) => {
    if (event.key === 'Escape') cleanup(true);
  };
  activeClose = cleanup;
  const update = (dismiss, restoreTarget) => {
    if (dismiss === true) {
      cleanup(true);
      return;
    }
    const nextPanel = renderPanel(state, update);
    overlay.replaceChildren(nextPanel);
    if (restoreTarget === 'freq') {
      nextPanel.querySelector('select')?.focus({ preventScroll: true });
    }
  };
  const panel = renderPanel(state, update);
  overlay.append(panel);
  overlay.addEventListener('click', event => {
    if (event.target === overlay) cleanup(true);
  });
  document.addEventListener('keydown', onKey);
  document.body.append(overlay);
  panel.focus({ preventScroll: true });
  markShown?.();
}

// Mounts the reminder: shows the pop-up once per day (or week) on open,
// and adds a "Reminder" button to reopen it at any time.
const STYLE = `
.reminder-overlay{position:fixed;inset:0;background:rgba(15,20,40,.6);display:flex;align-items:center;justify-content:center;z-index:9999;padding:16px;overflow-y:auto}
.reminder-panel{background:#fff;color:#161a2b;color-scheme:light;border-radius:14px;max-width:560px;width:100%;max-height:calc(100vh - 32px);overflow-y:auto;box-sizing:border-box;padding:22px 24px;box-shadow:0 20px 60px rgba(0,0,0,.3);font:14px/1.5 system-ui,sans-serif}
.reminder-panel:focus{outline:none}
.reminder-panel h2{margin:0 0 4px;font-size:20px;color:#161a2b}
.reminder-note{margin:0 0 12px;color:#4f566b;font-size:13px}
.reminder-list{list-style:none;padding:0;margin:0 0 14px}
.reminder-list li{padding:8px 0;border-bottom:1px solid #eceef5}
.reminder-list label{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 6px;cursor:pointer}
.reminder-list input[type=checkbox]{flex:none;margin:0;accent-color:#1e3fa8}
.reminder-panel a{color:#1c3aa9;font-weight:600;white-space:nowrap}
.reminder-panel a:hover{color:#142a7d}
.reminder-done{opacity:.72;text-decoration:line-through}
.reminder-detail{color:#4f566b}
.reminder-settings{display:flex;gap:12px 16px;flex-wrap:wrap;margin-bottom:14px;align-items:center}
.reminder-settings label{display:inline-flex;align-items:center;gap:6px}
.reminder-panel select{background:#fff;color:#161a2b;border:1px solid #c5ccdc;border-radius:8px;padding:5px 9px}
.reminder-panel button.reminder-close{background:linear-gradient(180deg,#2e50d1 0%,#1b369c 100%);color:#fff;border:1px solid #162c82;border-radius:10px;padding:9px 18px;font-weight:700;cursor:pointer;transform:perspective(500px) rotateX(8deg);box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 4px 0 #0e1e5e,0 8px 16px rgba(22,44,130,.25);transition:transform .16s ease,box-shadow .16s ease}
.reminder-panel button.reminder-close:hover{background:linear-gradient(180deg,#395ee0 0%,#2140b2 100%);color:#fff;transform:perspective(500px) rotateX(12deg) translateY(-2px);box-shadow:inset 0 1px 0 rgba(255,255,255,.45),0 6px 0 #0e1e5e,0 12px 22px rgba(22,44,130,.32)}
.reminder-panel button.reminder-close:active{transform:perspective(500px) rotateX(2deg) translateY(3px);box-shadow:inset 0 1px 0 rgba(255,255,255,.2),0 1px 0 #0e1e5e}
.reminder-panel button.reminder-close:focus-visible,.reminder-panel a:focus-visible,.reminder-panel input:focus-visible,.reminder-panel select:focus-visible{outline:2.5px solid #1e3fa8;outline-offset:2px}
.topbar button.reminder-button,button.reminder-button{margin-left:0;background:linear-gradient(180deg,rgba(255,255,255,.18) 0%,rgba(255,255,255,.08) 100%);border:1px solid rgba(255,255,255,.34);border-radius:12px;padding:8px 15px;font-size:.81rem;font-weight:700;line-height:1.2;white-space:nowrap;cursor:pointer;color:#f7f4ec;transform:perspective(560px) rotateX(9deg) rotateY(-2deg);box-shadow:inset 0 1px 0 rgba(255,255,255,.4),inset 0 -2px 0 rgba(0,0,0,.22),0 4px 0 #1f284a,0 8px 16px rgba(0,0,0,.35);transition:transform .16s ease,box-shadow .16s ease,background .16s ease}
.topbar button.reminder-button:hover,button.reminder-button:hover{background:linear-gradient(180deg,rgba(255,255,255,.26) 0%,rgba(255,255,255,.12) 100%);border-color:rgba(255,255,255,.55);color:#fff;transform:perspective(560px) rotateX(13deg) rotateY(-2deg) translateY(-2px);box-shadow:inset 0 1px 0 rgba(255,255,255,.5),0 6px 0 #1f284a,0 12px 22px rgba(0,0,0,.42)}
.topbar button.reminder-button:active,button.reminder-button:active{transform:perspective(560px) rotateX(3deg) translateY(3px);box-shadow:inset 0 1px 0 rgba(255,255,255,.2),0 1px 0 #1f284a}
.topbar button.reminder-button:focus-visible,button.reminder-button:focus-visible{outline:2.5px solid #9db4ff;outline-offset:2px}
@media (max-width:480px){.reminder-panel{padding:18px 16px}}
`;

function injectStyle() {
  if (document.getElementById('daily-reminder-style')) return;
  const style = el('style', { id: 'daily-reminder-style' });
  style.textContent = STYLE;
  document.head.append(style);
}

export function mountDailyReminder() {
  if (!document.head || !document.body) return; // not in a browser page (e.g. test stubs)
  injectStyle();
  const state = loadReminder();
  const button = el('button', { type: 'button', class: 'reminder-button', text: 'Daily reminder', title: 'Open today\u2019s practice reminder' });
  const reopen = () => openPanel(state, null, button);
  button.addEventListener('click', reopen);
  const host = document.querySelector('.topbar-actions') || document.querySelector('.topbar, header');
  host?.append(button);
  if (isDue(state)) {
    openPanel(state, () => {
      state.lastShown = state.frequency === 'weekly' ? weekKey() : today();
      saveReminder(state);
    }, button);
  }
}

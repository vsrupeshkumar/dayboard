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
        el('strong', { text: ' ' + task.title }),
        el('span', { class: 'reminder-detail', text: ' — ' + task.detail }),
        el('a', { href: task.href, target: '_blank', rel: 'noopener', text: ' open ↗' }),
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
    onChange();
  });
  const enabled = el('input', { type: 'checkbox' });
  enabled.checked = state.enabled;
  enabled.addEventListener('change', () => {
    state.enabled = enabled.checked;
    saveReminder(state);
  });
  const close = el('button', { type: 'button', class: 'reminder-close', text: 'Done for now' });
  close.addEventListener('click', () => onChange(true));
  return el('div', { class: 'reminder-panel', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Daily reminder' }, [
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

function openPanel(state, markShown) {
  document.querySelector('.reminder-overlay')?.remove();
  const overlay = el('div', { class: 'reminder-overlay' });
  const update = (dismiss) => {
    if (dismiss === true) overlay.remove();
    else overlay.replaceChildren(renderPanel(state, update));
  };
  overlay.append(renderPanel(state, update));
  overlay.addEventListener('click', event => {
    if (event.target === overlay) overlay.remove();
  });
  document.addEventListener('keydown', function onKey(event) {
    if (event.key === 'Escape') {
      overlay.remove();
      document.removeEventListener('keydown', onKey);
    }
  });
  document.body.append(overlay);
  markShown?.();
}

// Mounts the reminder: shows the pop-up once per day (or week) on open,
// and adds a "Reminder" button to reopen it at any time.
const STYLE = `
.reminder-overlay{position:fixed;inset:0;background:rgba(15,20,40,.55);display:flex;align-items:center;justify-content:center;z-index:9999;padding:16px}
.reminder-panel{background:#fff;color:#161a2b;border-radius:14px;max-width:560px;width:100%;padding:22px 24px;box-shadow:0 20px 60px rgba(0,0,0,.3);font:14px/1.5 system-ui,sans-serif}
.reminder-panel h2{margin:0 0 4px;font-size:20px}
.reminder-note{margin:0 0 12px;color:#5a6178;font-size:13px}
.reminder-list{list-style:none;padding:0;margin:0 0 14px}
.reminder-list li{padding:8px 0;border-bottom:1px solid #eceef5}
.reminder-done{opacity:.55;text-decoration:line-through}
.reminder-detail{color:#5a6178}
.reminder-settings{display:flex;gap:16px;flex-wrap:wrap;margin-bottom:14px;align-items:center}
.reminder-close{background:#2d4fd8;color:#fff;border:0;border-radius:8px;padding:9px 16px;cursor:pointer}
.reminder-button{margin-left:8px;background:transparent;border:1px solid currentColor;border-radius:8px;padding:6px 10px;cursor:pointer;color:inherit}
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
  const reopen = () => openPanel(state, null);
  const button = el('button', { type: 'button', class: 'reminder-button', text: 'Daily reminder', title: 'Open today\u2019s practice reminder' });
  button.addEventListener('click', reopen);
  document.querySelector('.topbar, header')?.append(button);
  if (isDue(state)) {
    openPanel(state, () => {
      state.lastShown = state.frequency === 'weekly' ? weekKey() : today();
      saveReminder(state);
    });
  }
}

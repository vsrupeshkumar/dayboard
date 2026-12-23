import {createVault, unlockVault, saveVault} from './vault-crypto.js';
import {SEEDED_VAULT, SEED_VERSION} from './mail-seed.js';

const STORE = 'dayboard.vault.v1';      // encrypted record, this browser only
const SEED_V_KEY = 'dayboard.vault.seed.v';
const FAILS = 'dayboard.vault.fails';   // soft brute-force slowdown
const COMMAND_STORE = 'dayboard-command-v1';
const IDLE_MS = 2 * 60 * 1000;
const EMAIL_RE = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const CATEGORIES = [
  ['personal', 'Personal'],
  ['hackathon', 'Hackathons'],
  ['bounty', 'Bug bounty'],
  ['oss', 'Open source'],
  ['team', 'Team / org'],
  ['store', 'Store / project'],
  ['family', 'Family'],
  ['other', 'Other']
];
const $ = id => document.getElementById(id);

let record = null;
let key = null;
let data = null;
let current = null;
let activeTab = location.hash === '#notes' ? 'notes' : 'mail';
let activeCategory = 'all';
let maskAddresses = false;
let idleTimer = null;
let saveTimer = null;
let clipTimer = null;

const load = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE));
    if (saved && saved.v === 1) return saved;
  } catch { /* fall back to pre-seeded vault */ }
  return SEEDED_VAULT ? structuredClone(SEEDED_VAULT) : null;
};
const persist = () => localStorage.setItem(STORE, JSON.stringify(record));
const say = (el, msg) => { $(el).textContent = msg; };

function normalizeData(raw) {
  const safe = raw && typeof raw === 'object' ? raw : {};
  return {
    notes: Array.isArray(safe.notes) ? safe.notes : [],
    mailIds: Array.isArray(safe.mailIds) ? safe.mailIds : []
  };
}

function parseEmails(text) {
  const found = String(text || '').match(EMAIL_RE) || [];
  const seen = new Set();
  const out = [];
  for (const raw of found) {
    const email = raw.trim().toLowerCase();
    if (!email || seen.has(email)) continue;
    seen.add(email);
    out.push(email);
  }
  return out;
}

// Masked replacement for prompt(), so keys are never shown on screen.
function askSecret(label) {
  return new Promise(resolve => {
    const d = $('ask');
    $('ask-label').textContent = label;
    $('ask-input').value = '';
    d.onclose = () => { const v = d.returnValue === 'ok' ? $('ask-input').value : ''; $('ask-input').value = ''; resolve(v); };
    d.returnValue = '';
    d.showModal();
  });
}

function updateLockTargetUI() {
  const isMail = activeTab === 'mail';
  $('target-mail').setAttribute('aria-selected', String(isMail));
  $('target-notes').setAttribute('aria-selected', String(!isMail));
  const first = !record;
  $('lock-hint').textContent = first
    ? 'Set a lock code for this browser to protect your ' + (isMail ? 'Mail ID list' : 'Notes') + '.'
    : 'Enter the lock code to open your ' + (isMail ? 'Mail ID list' : 'Notes') + '.';
}

function showLock() {
  record = load();
  const first = !record;
  $('lock-title').textContent = first ? 'Set your lock code' : 'Locked Workspace';
  $('key2').hidden = !first;
  $('key2').required = first;
  $('lock-submit').textContent = first ? 'Create lock & open' : 'Open lock';
  $('key').value = $('key2').value = '';
  $('lock-reset-seed').hidden = true;
  say('lock-error', '');
  $('lock').hidden = false;
  $('app').hidden = true;
  updateLockTargetUI();
  $('key').focus();
}

function lockNow() {
  clearTimeout(idleTimer); clearTimeout(saveTimer);
  key = data = current = record = null;
  $('title').value = $('body').value = '';
  $('mail-list').replaceChildren();
  $('list').replaceChildren();
  $('menu').hidden = true;
  $('mail-add-form').hidden = true;
  $('mail-bulk-form').hidden = true;
  showLock();
}

function bumpIdle() {
  clearTimeout(idleTimer);
  if (key) idleTimer = setTimeout(lockNow, IDLE_MS);
}

function updateCounts() {
  $('mail-count').textContent = String(data?.mailIds?.length || 0);
  $('notes-count').textContent = String(data?.notes?.length || 0);
}

function setTab(tab) {
  activeTab = tab === 'notes' ? 'notes' : 'mail';
  const isMail = activeTab === 'mail';
  $('tab-mail').setAttribute('aria-selected', String(isMail));
  $('tab-notes').setAttribute('aria-selected', String(!isMail));
  $('mail-view').hidden = !isMail;
  $('notes-view').hidden = isMail;
  $('search').placeholder = isMail ? 'Search mail IDs, labels, linked sites…' : 'Search notes…';
  if (location.hash !== '#' + activeTab) history.replaceState(null, '', '#' + activeTab);
  if (isMail) renderMailList();
  else renderList();
}

async function mergeSeededMailIds(secret) {
  if (!SEEDED_VAULT) return 0;
  try {
    const seeded = await unlockVault(secret, SEEDED_VAULT);
    const seedMails = normalizeData(seeded.data).mailIds;
    const byEmail = new Map(data.mailIds.map(m => [m.email.toLowerCase(), m]));
    let changed = 0;
    for (const item of seedMails) {
      const email = String(item.email || '').trim().toLowerCase();
      if (!email) continue;
      const cur = byEmail.get(email);
      if (!cur) {
        const created = {...item, id: crypto.randomUUID()};
        data.mailIds.push(created);
        byEmail.set(email, created);
        changed++;
      } else {
        if (!cur.label && item.label) { cur.label = item.label; changed++; }
        if (!cur.note && item.note) { cur.note = item.note; changed++; }
        if ((!cur.category || cur.category === 'personal') && item.category && item.category !== 'personal') {
          cur.category = item.category;
          changed++;
        }
      }
    }
    if (changed) {
      record = await saveVault(record, key, data);
      persist();
    }
    localStorage.setItem(SEED_V_KEY, String(SEED_VERSION));
    return changed;
  } catch {
    return -1;
  }
}

async function submitLock(e) {
  e.preventDefault();
  say('lock-error', '');
  $('lock-reset-seed').hidden = true;
  const secret = $('key').value;
  const btn = $('lock-submit');
  btn.disabled = true;
  try {
    if (!record) {
      if (secret.length < 4) return say('lock-error', 'Use at least 4 characters.');
      if (secret !== $('key2').value) return say('lock-error', 'The two codes do not match.');
      const initial = {notes: [], mailIds: []};
      const made = await createVault(secret, initial);
      record = made.record; key = made.key; data = initial;
      persist();
    } else {
      localStorage.removeItem(FAILS); localStorage.removeItem(FAILS + '.at');
      try {
        const unlocked = await unlockVault(secret, record);
        data = normalizeData(unlocked.data);
        key = unlocked.key;
        const savedSeedV = Number(localStorage.getItem(SEED_V_KEY) || 1);
        if (localStorage.getItem(STORE) && (!data.mailIds.length || savedSeedV < SEED_VERSION)) {
          await mergeSeededMailIds(secret);
        }
      } catch {
        // If this browser had an older local vault with a different key, back it up and open the pre-seeded list directly.
        if (localStorage.getItem(STORE) && SEEDED_VAULT) {
          try {
            const seeded = await unlockVault(secret, SEEDED_VAULT);
            localStorage.setItem(STORE + '.backup', localStorage.getItem(STORE));
            record = structuredClone(SEEDED_VAULT);
            data = normalizeData(seeded.data);
            key = seeded.key;
            persist();
            $('key').value = $('key2').value = '';
            $('lock').hidden = true;
            $('app').hidden = false;
            updateCounts();
            setTab(activeTab);
            bumpIdle();
            return;
          } catch { /* not seed key */ }
        }
        return say('lock-error', 'Wrong lock code.');
      }
    }
    $('key').value = $('key2').value = '';
    $('lock').hidden = true;
    $('app').hidden = false;
    updateCounts();
    setTab(activeTab);
    bumpIdle();
  } finally { btn.disabled = false; }
}

function queuePersist(statusEl) {
  say(statusEl, 'Saving…');
  clearTimeout(saveTimer);
  saveTimer = setTimeout(async () => {
    if (!key) return;
    record = await saveVault(record, key, data);
    persist();
    say(statusEl, 'Saved & encrypted');
    updateCounts();
    if (activeTab === 'notes') renderList();
  }, 350);
}

async function copyText(text, statusEl, message) {
  try {
    await navigator.clipboard.writeText(text);
    say(statusEl, message || 'Copied. Clipboard clears in 30s.');
    clearTimeout(clipTimer);
    clipTimer = setTimeout(() => navigator.clipboard.writeText('').catch(() => {}), 30000);
  } catch {
    say(statusEl, 'Could not copy automatically.');
  }
}

function renderCategoryPills() {
  const counts = {all: data.mailIds.length};
  for (const item of data.mailIds) {
    const cat = CATEGORIES.some(([v]) => v === item.category) ? item.category : 'personal';
    counts[cat] = (counts[cat] || 0) + 1;
  }
  const entries = [['all', 'All'], ...CATEGORIES.filter(([v]) => counts[v] > 0)];
  $('mail-cats').replaceChildren(...entries.map(([val, label]) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'cat-pill';
    b.textContent = `${label} (${counts[val] || 0})`;
    b.setAttribute('aria-pressed', String(activeCategory === val));
    b.onclick = () => {
      activeCategory = val;
      renderMailList();
    };
    return b;
  }));
}

function renderMailList() {
  renderCategoryPills();
  const q = $('search').value.trim().toLowerCase();
  const list = data.mailIds.filter(item => {
    const cat = CATEGORIES.some(([v]) => v === item.category) ? item.category : 'personal';
    if (activeCategory !== 'all' && cat !== activeCategory) return false;
    return !q || [item.email, item.label, cat, item.note].join('\n').toLowerCase().includes(q);
  });

  $('mail-list').replaceChildren(...list.map((item, idx) => {
    const tr = document.createElement('tr');

    const numTd = document.createElement('td');
    numTd.className = 'mail-index';
    numTd.textContent = String(idx + 1);

    const addrTd = document.createElement('td');
    const addrBtn = document.createElement('button');
    addrBtn.type = 'button';
    addrBtn.className = 'mail-address-btn' + (maskAddresses ? ' masked' : '');
    addrBtn.textContent = item.email;
    addrBtn.title = 'Click to copy ' + item.email;
    addrBtn.onclick = () => copyText(item.email, 'mail-status', `Copied ${item.email}. Clears in 30s.`);
    addrTd.append(addrBtn);

    const labelTd = document.createElement('td');
    const label = document.createElement('input');
    label.type = 'text';
    label.value = item.label || '';
    label.placeholder = 'Label…';
    label.setAttribute('aria-label', 'Label for ' + item.email);
    label.addEventListener('input', () => {
      item.label = label.value;
      item.updated = Date.now();
      queuePersist('mail-status');
    });
    labelTd.append(label);

    const catTd = document.createElement('td');
    const cat = document.createElement('select');
    cat.setAttribute('aria-label', 'Category for ' + item.email);
    for (const [val, text] of CATEGORIES) {
      const opt = document.createElement('option');
      opt.value = val; opt.textContent = text;
      cat.append(opt);
    }
    cat.value = CATEGORIES.some(([v]) => v === item.category) ? item.category : 'personal';
    cat.addEventListener('change', () => {
      item.category = cat.value;
      item.updated = Date.now();
      renderCategoryPills();
      queuePersist('mail-status');
    });
    catTd.append(cat);

    const noteTd = document.createElement('td');
    const note = document.createElement('input');
    note.type = 'text';
    note.value = item.note || '';
    note.placeholder = 'Linked sites / tracking note…';
    note.setAttribute('aria-label', 'Linked websites for ' + item.email);
    note.addEventListener('input', () => {
      item.note = note.value;
      item.updated = Date.now();
      queuePersist('mail-status');
    });
    noteTd.append(note);

    const actTd = document.createElement('td');
    actTd.className = 'col-actions';
    const actions = document.createElement('div');
    actions.className = 'mail-actions';

    const copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.textContent = 'Copy';
    copyBtn.onclick = () => copyText(item.email, 'mail-status', `Copied ${item.email}. Clears in 30s.`);

    const inboxLink = document.createElement('a');
    inboxLink.href = 'https://mail.google.com/mail/u/?authuser=' + encodeURIComponent(item.email);
    inboxLink.target = '_blank';
    inboxLink.rel = 'noopener noreferrer';
    inboxLink.textContent = 'Inbox ↗';

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'danger';
    delBtn.textContent = 'Delete';
    delBtn.onclick = async () => {
      if (!confirm(`Remove ${item.email} from your locked list?`)) return;
      data.mailIds = data.mailIds.filter(m => m.id !== item.id);
      record = await saveVault(record, key, data);
      persist();
      updateCounts();
      renderMailList();
      say('mail-status', 'Removed.');
    };

    actions.append(copyBtn, inboxLink, delBtn);
    actTd.append(actions);
    tr.append(numTd, addrTd, labelTd, catTd, noteTd, actTd);
    return tr;
  }));

  $('mail-empty').hidden = list.length > 0;
  updateCounts();
}

async function addMailItem(e) {
  e.preventDefault();
  const email = $('mail-input').value.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return say('mail-status', 'Enter a valid email address.');
  }
  if (data.mailIds.some(m => m.email === email)) {
    return say('mail-status', 'That mail ID is already in your list.');
  }
  data.mailIds.push({
    id: crypto.randomUUID(),
    email,
    label: $('mail-label').value.trim(),
    category: $('mail-category').value,
    note: $('mail-note').value.trim(),
    updated: Date.now()
  });
  record = await saveVault(record, key, data);
  persist();
  $('mail-input').value = '';
  $('mail-label').value = '';
  $('mail-note').value = '';
  $('mail-add-form').hidden = true;
  activeCategory = 'all';
  renderMailList();
  say('mail-status', 'Saved & encrypted.');
}

async function importBulkMail(e) {
  e.preventDefault();
  const emails = parseEmails($('mail-bulk-text').value);
  if (!emails.length) return say('mail-status', 'No email addresses found in the pasted text.');
  const existing = new Set(data.mailIds.map(m => m.email.toLowerCase()));
  let added = 0;
  let skipped = 0;
  for (const email of emails) {
    if (existing.has(email)) { skipped++; continue; }
    existing.add(email);
    data.mailIds.push({
      id: crypto.randomUUID(),
      email,
      label: '',
      category: 'personal',
      note: '',
      updated: Date.now()
    });
    added++;
  }
  record = await saveVault(record, key, data);
  persist();
  $('mail-bulk-text').value = '';
  $('mail-bulk-form').hidden = true;
  activeCategory = 'all';
  renderMailList();
  say('mail-status', `Imported ${added} mail ID${added === 1 ? '' : 's'}${skipped ? ` (${skipped} duplicate${skipped === 1 ? '' : 's'} skipped)` : ''}.`);
}

async function pullFromAccountsTab() {
  try {
    const raw = JSON.parse(localStorage.getItem(COMMAND_STORE) || '{}');
    const accounts = Array.isArray(raw.accounts) ? raw.accounts : [];
    if (!accounts.length) return say('mail-status', 'No email accounts found in the Accounts tab of this browser.');
    const existing = new Set(data.mailIds.map(m => m.email.toLowerCase()));
    let added = 0;
    for (const acc of accounts) {
      const email = String(acc.email || '').trim().toLowerCase();
      if (!email || existing.has(email)) continue;
      existing.add(email);
      data.mailIds.push({
        id: crypto.randomUUID(),
        email,
        label: String(acc.label || ''),
        category: 'personal',
        note: 'Pulled from Accounts tab',
        updated: Date.now()
      });
      added++;
    }
    if (!added) return say('mail-status', 'All Accounts tab emails are already in your locked list.');
    record = await saveVault(record, key, data);
    persist();
    renderMailList();
    say('mail-status', `Pulled ${added} email${added === 1 ? '' : 's'} into your locked list.`);
  } catch {
    say('mail-status', 'Could not read Accounts tab data.');
  }
}

function renderList() {
  const q = $('search').value.trim().toLowerCase();
  const notes = [...data.notes].sort((a, b) => b.updated - a.updated)
    .filter(n => !q || (n.title + '\n' + n.body).toLowerCase().includes(q));
  $('list').replaceChildren(...notes.map(n => {
    const li = document.createElement('li'), b = document.createElement('button'), s = document.createElement('small');
    b.type = 'button';
    b.textContent = n.title || 'Untitled';
    s.textContent = {note: 'Note', login: 'Login', '2fa': '2-step codes'}[n.kind] + ' · ' + new Date(n.updated).toLocaleDateString();
    b.append(s);
    if (current === n.id) b.setAttribute('aria-current', 'true');
    b.onclick = () => openNote(n.id);
    li.append(b);
    return li;
  }));
  $('empty').hidden = data.notes.length > 0;
  updateCounts();
}

function openNote(id) {
  const n = data.notes.find(x => x.id === id);
  if (!n) { current = null; $('editor').hidden = true; return renderList(); }
  current = id;
  $('title').value = n.title; $('kind').value = n.kind; $('body').value = n.body;
  $('editor').hidden = false;
  say('status', '');
  renderList();
}

function queueSave() {
  const n = data.notes.find(x => x.id === current);
  if (!n) return;
  n.title = $('title').value; n.kind = $('kind').value; n.body = $('body').value; n.updated = Date.now();
  queuePersist('status');
}

function newNote() {
  const n = {id: crypto.randomUUID(), title: '', kind: 'note', body: '', updated: Date.now()};
  data.notes.push(n);
  openNote(n.id);
  queueSave();
  $('title').focus();
}

async function remove() {
  if (!current || !confirm('Delete this note forever?')) return;
  data.notes = data.notes.filter(n => n.id !== current);
  current = null; $('editor').hidden = true;
  record = await saveVault(record, key, data); persist(); renderList();
}

function exportBackup() {
  const url = URL.createObjectURL(new Blob([JSON.stringify(record)], {type: 'application/json'}));
  const a = Object.assign(document.createElement('a'), {href: url, download: 'dayboard-locked-backup.json'});
  a.click(); URL.revokeObjectURL(url);
}

async function importBackup(file) {
  try {
    const incoming = JSON.parse(await file.text());
    const secret = await askSecret('Lock code for this backup');
    if (!secret) return;
    await unlockVault(secret, incoming);
    if (!confirm('Replace the mail IDs and notes in this browser with the backup?')) return;
    localStorage.setItem(STORE, JSON.stringify(incoming));
    lockNow();
  } catch { alert('That file is not a valid backup, or the lock code is wrong.'); }
}

async function changeKey() {
  const next = await askSecret('New lock code (at least 4 characters)');
  if (!next || next.length < 4) return;
  if (await askSecret('Repeat the new lock code') !== next) return alert('Codes did not match.');
  ({record, key} = await createVault(next, data));
  persist();
  alert('Lock code changed.');
}

function wipe() {
  if (!confirm('Reset this browser’s local vault back to the pre-seeded Mail ID list?')) return;
  localStorage.removeItem(STORE); localStorage.removeItem(FAILS); localStorage.removeItem(FAILS + '.at');
  lockNow();
}

$('target-mail').onclick = () => { activeTab = 'mail'; updateLockTargetUI(); $('key').focus(); };
$('target-notes').onclick = () => { activeTab = 'notes'; updateLockTargetUI(); $('key').focus(); };
$('lock-form').addEventListener('submit', submitLock);
$('lock-reset-seed').onclick = async () => {
  const secret = $('key').value;
  if (!secret || !SEEDED_VAULT) return;
  try {
    const unlocked = await unlockVault(secret, SEEDED_VAULT);
    record = structuredClone(SEEDED_VAULT);
    data = normalizeData(unlocked.data);
    key = unlocked.key;
    persist();
    localStorage.removeItem(FAILS); localStorage.removeItem(FAILS + '.at');
    $('key').value = $('key2').value = '';
    $('lock').hidden = true;
    $('app').hidden = false;
    updateCounts();
    setTab(activeTab);
    bumpIdle();
  } catch {
    say('lock-error', 'Wrong lock code.');
  }
};
$('tab-mail').onclick = () => setTab('mail');
$('tab-notes').onclick = () => setTab('notes');
$('lock-now').onclick = lockNow;
$('search').oninput = () => activeTab === 'mail' ? renderMailList() : renderList();

$('mail-toggle-add').onclick = () => {
  $('mail-bulk-form').hidden = true;
  $('mail-add-form').hidden = !$('mail-add-form').hidden;
  if (!$('mail-add-form').hidden) $('mail-input').focus();
};
$('mail-add-cancel').onclick = () => { $('mail-add-form').hidden = true; };
$('mail-add-form').addEventListener('submit', addMailItem);

$('mail-toggle-bulk').onclick = () => {
  $('mail-add-form').hidden = true;
  $('mail-bulk-form').hidden = !$('mail-bulk-form').hidden;
  if (!$('mail-bulk-form').hidden) $('mail-bulk-text').focus();
};
$('mail-bulk-cancel').onclick = () => { $('mail-bulk-form').hidden = true; };
$('mail-bulk-form').addEventListener('submit', importBulkMail);

$('mail-import-accounts').onclick = pullFromAccountsTab;
$('mail-copy-all').onclick = () => {
  if (!data.mailIds.length) return say('mail-status', 'Nothing to copy yet.');
  const formatted = data.mailIds.map((m, i) => `${i + 1}. ${m.email}`).join('\n');
  copyText(formatted, 'mail-status', `Copied ${data.mailIds.length} mail IDs. Clears in 30s.`);
};
$('mail-mask').onclick = e => {
  maskAddresses = !maskAddresses;
  e.target.textContent = maskAddresses ? 'Show addresses' : 'Hide addresses';
  e.target.setAttribute('aria-pressed', String(maskAddresses));
  renderMailList();
};

$('restore-seed').onclick = async () => {
  $('menu').hidden = true;
  const secret = await askSecret('Enter the pre-seeded lock code');
  if (!secret) return;
  const added = await mergeSeededMailIds(secret);
  if (added < 0) return alert('That lock code did not match the pre-seeded list.');
  renderMailList();
  say('mail-status', added ? `Merged ${added} pre-seeded mail IDs.` : 'All 18 pre-seeded mail IDs are already present.');
};

$('new').onclick = newNote;
for (const id of ['title', 'kind', 'body']) $(id).addEventListener('input', queueSave);
$('delete').onclick = remove;
$('copy').onclick = () => copyText($('body').value, 'status', 'Copied. Clipboard clears in 30s.');
$('reveal').onclick = e => {
  const hidden = $('body').classList.toggle('masked');
  e.target.textContent = hidden ? 'Show text' : 'Hide text';
  e.target.setAttribute('aria-pressed', String(hidden));
};
$('menu-btn').onclick = () => { $('menu').hidden = !$('menu').hidden; };
$('export').onclick = exportBackup;
$('import').onchange = e => e.target.files[0] && importBackup(e.target.files[0]);
$('change-key').onclick = changeKey;
$('wipe').onclick = wipe;
for (const ev of ['pointerdown', 'keydown', 'scroll']) document.addEventListener(ev, bumpIdle, {passive: true});
let hiddenAt = 0;   // leaving the tab briefly (e.g. to read an authenticator app) is fine; 30s+ locks
document.addEventListener('visibilitychange', () => {
  if (document.hidden) hiddenAt = Date.now();
  else if (key && hiddenAt && Date.now() - hiddenAt > 30000) lockNow();
});
showLock();

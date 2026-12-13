import {createVault, unlockVault, saveVault} from './vault-crypto.js';

const STORE = 'dayboard.vault.v1';      // encrypted record, this browser only
const FAILS = 'dayboard.vault.fails';   // soft brute-force slowdown
const IDLE_MS = 2 * 60 * 1000;
const $ = id => document.getElementById(id);

let record = null, key = null, data = null, current = null, idleTimer = null, saveTimer = null, clipTimer = null;

const load = () => { try { return JSON.parse(localStorage.getItem(STORE)); } catch { return null; } };
const persist = () => localStorage.setItem(STORE, JSON.stringify(record));
const say = (el, msg) => { $(el).textContent = msg; };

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

function showLock() {
  record = load();
  const first = !record;
  $('lock-title').textContent = first ? 'Set your secret key' : 'Locked';
  $('lock-hint').textContent = first
    ? 'Choose the key that opens this page. It is never stored. If you forget it, the notes cannot be recovered.'
    : 'Enter the secret key.';
  $('key2').hidden = !first;
  $('key2').required = first;
  $('lock-submit').textContent = first ? 'Create locked notes' : 'Unlock';
  $('key').value = $('key2').value = '';
  $('lock').hidden = false;
  $('app').hidden = true;
  $('key').focus();
}

function lockNow() {
  clearTimeout(idleTimer); clearTimeout(saveTimer);
  key = data = current = record = null;
  $('title').value = $('body').value = '';
  $('list').replaceChildren();
  $('menu').hidden = true;
  showLock();
}

function bumpIdle() {
  clearTimeout(idleTimer);
  if (key) idleTimer = setTimeout(lockNow, IDLE_MS);
}

async function submitLock(e) {
  e.preventDefault();
  say('lock-error', '');
  const secret = $('key').value;
  const btn = $('lock-submit');
  btn.disabled = true;
  try {
    if (!record) {
      if (secret.length < 4) return say('lock-error', 'Use at least 4 characters.');
      if (secret !== $('key2').value) return say('lock-error', 'The two keys do not match.');
      const made = await createVault(secret, {notes: []});
      record = made.record; key = made.key; data = {notes: []};
      persist();
    } else {
      const wait = Math.min(60, 2 ** Math.max(0, Number(localStorage.getItem(FAILS) || 0) - 2)) * 1000;
      const until = Number(localStorage.getItem(FAILS + '.at') || 0) + wait;
      if (Date.now() < until) return say('lock-error', `Too many wrong tries. Wait ${Math.ceil((until - Date.now()) / 1000)}s.`);
      try {
        ({data, key} = await unlockVault(secret, record));
        localStorage.removeItem(FAILS); localStorage.removeItem(FAILS + '.at');
      } catch {
        localStorage.setItem(FAILS, String(Number(localStorage.getItem(FAILS) || 0) + 1));
        localStorage.setItem(FAILS + '.at', String(Date.now()));
        return say('lock-error', 'Wrong key.');
      }
    }
    $('key').value = $('key2').value = '';
    $('lock').hidden = true;
    $('app').hidden = false;
    renderList();
    bumpIdle();
  } finally { btn.disabled = false; }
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
  say('status', 'Saving…');
  clearTimeout(saveTimer);
  saveTimer = setTimeout(async () => {
    if (!key) return;
    record = await saveVault(record, key, data);
    persist();
    say('status', 'Saved & encrypted');
    renderList();
  }, 400);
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

async function copy() {
  await navigator.clipboard.writeText($('body').value);
  say('status', 'Copied. Clipboard clears in 30s.');
  clearTimeout(clipTimer);
  clipTimer = setTimeout(() => navigator.clipboard.writeText('').catch(() => {}), 30000);
}

function exportBackup() {
  const url = URL.createObjectURL(new Blob([JSON.stringify(record)], {type: 'application/json'}));
  const a = Object.assign(document.createElement('a'), {href: url, download: 'locked-notes-backup.json'});
  a.click(); URL.revokeObjectURL(url);
}

async function importBackup(file) {
  try {
    const incoming = JSON.parse(await file.text());
    const secret = await askSecret('Secret key for this backup');
    if (!secret) return;
    await unlockVault(secret, incoming);   // proves the key matches before replacing anything
    if (!confirm('Replace the notes in this browser with the backup?')) return;
    localStorage.setItem(STORE, JSON.stringify(incoming));
    lockNow();
  } catch { alert('That file is not a valid backup, or the key is wrong.'); }
}

async function changeKey() {
  const next = await askSecret('New secret key (at least 4 characters)');
  if (!next || next.length < 4) return;
  if (await askSecret('Repeat the new key') !== next) return alert('Keys did not match.');
  ({record, key} = await createVault(next, data));
  persist();
  alert('Secret key changed.');
}

function wipe() {
  if (!confirm('Erase ALL locked notes from this browser? This cannot be undone.')) return;
  localStorage.removeItem(STORE); localStorage.removeItem(FAILS); localStorage.removeItem(FAILS + '.at');
  lockNow();
}

$('lock-form').addEventListener('submit', submitLock);
$('new').onclick = newNote;
$('lock-now').onclick = lockNow;
$('search').oninput = renderList;
for (const id of ['title', 'kind', 'body']) $(id).addEventListener('input', queueSave);
$('delete').onclick = remove;
$('copy').onclick = copy;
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

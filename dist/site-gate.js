const VERIFIER = {
  iter: 200000,
  salt: 'DxLaBYXHUe40QeaMEN879A==',
  hash: 'ynHTrUlKlh3wOGueBwbYgF3OQI8Ghs/51Ymllnel9ws=',
};
const SESSION_KEY = 'dayboard.site.session.v1';

const enc = new TextEncoder();
const unb64 = text => Uint8Array.from(atob(text), c => c.charCodeAt(0));
const b64 = bytes => btoa(String.fromCharCode(...new Uint8Array(bytes)));

function constantTimeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export async function verifySitePassword(secret) {
  if (typeof secret !== 'string' || !secret.length) return false;
  const base = await crypto.subtle.importKey('raw', enc.encode(secret), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits(
    {name: 'PBKDF2', salt: unb64(VERIFIER.salt), iterations: VERIFIER.iter, hash: 'SHA-256'},
    base,
    256
  );
  return constantTimeEqual(b64(new Uint8Array(bits)), VERIFIER.hash);
}

async function sessionProof() {
  const digest = await crypto.subtle.digest('SHA-256', enc.encode('dayboard-session:' + VERIFIER.hash));
  return b64(new Uint8Array(digest));
}

function injectGateStyles() {
  if (!document.head || document.getElementById('site-gate-style')) return;
  const style = document.createElement('style');
  style.id = 'site-gate-style';
  style.textContent = `
[hidden]{display:none!important}
.site-lock{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;padding:20px;background:radial-gradient(ellipse 75% 65% at 50% 10%,#1c2856 0%,#11172d 55%,#0b1020 100%);color:#f7f4ec;font-family:'Plus Jakarta Sans',Inter,system-ui,-apple-system,sans-serif}
.site-lock-card{width:min(100%,390px);padding:28px 24px;border-radius:20px;background:rgba(20,27,54,.92);border:1px solid rgba(255,255,255,.14);box-shadow:0 24px 64px rgba(0,0,0,.48),inset 0 1px 0 rgba(255,255,255,.12);text-align:center;display:grid;gap:12px}
.site-lock-brand{display:inline-flex;align-items:center;justify-content:center;gap:8px;margin:0 auto;padding:5px 12px;border-radius:999px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);font-size:.78rem;font-weight:700;color:#f6e7c2}
.site-lock-icon{font-size:2rem;line-height:1}
.site-lock-card h1{margin:0;font-size:1.45rem;font-weight:700;letter-spacing:-.02em;color:#fff}
.site-lock-card p{margin:0;font-size:.88rem;color:#c7cee3;line-height:1.45}
.site-lock-form{display:grid;gap:10px;margin-top:4px}
.site-lock-form input{width:100%;min-height:44px;padding:10px 14px;border-radius:11px;border:1px solid rgba(255,255,255,.22);background:rgba(10,14,30,.75);color:#fff;font:inherit;font-size:16px;text-align:center;letter-spacing:.18em}
.site-lock-form input:focus{outline:2.5px solid #8fa6ff;outline-offset:2px;border-color:#8fa6ff}
.site-lock-form button{min-height:44px;padding:10px 16px;border-radius:11px;border:1px solid rgba(145,175,255,.45);background:linear-gradient(180deg,#375be0 0%,#213ea8 100%);color:#fff;font:inherit;font-size:.92rem;font-weight:700;cursor:pointer;box-shadow:inset 0 1px 0 rgba(255,255,255,.28),0 4px 12px rgba(20,40,120,.35)}
.site-lock-form button:hover{background:linear-gradient(180deg,#4468ee 0%,#2646bd 100%)}
.site-lock-form button:disabled{opacity:.65;cursor:wait}
.site-lock-err{min-height:1.2em;color:#ff9ba6;font-size:.84rem;font-weight:600}
`;
  document.head.append(style);
}

function attachLockButton(lockFn) {
  const host = document.querySelector('.topbar-actions') || document.querySelector('.top');
  if (!host || document.getElementById('site-lock-btn')) return;
  const btn = document.createElement('button');
  btn.id = 'site-lock-btn';
  btn.type = 'button';
  btn.textContent = '🔒 Lock';
  btn.title = 'Lock website';
  btn.addEventListener('click', lockFn);
  host.append(btn);
}

async function mountGate() {
  if (typeof document === 'undefined' || !document.body) return;
  const shell = document.getElementById('site-shell');
  const lockScreen = document.getElementById('site-lock');
  const entryMeta = document.querySelector('meta[name="dayboard-entry"]');
  const entry = entryMeta?.getAttribute('content');
  if (!shell || !lockScreen || !entry) return;

  injectGateStyles();
  const proof = await sessionProof();
  let appLoaded = false;

  const lockSite = () => {
    try { sessionStorage.removeItem(SESSION_KEY); } catch { /* ignore */ }
    shell.hidden = true;
    lockScreen.hidden = false;
    const input = document.getElementById('site-lock-key');
    const err = document.getElementById('site-lock-err');
    if (err) err.textContent = '';
    if (input) {
      input.value = '';
      input.focus();
    }
  };

  const unlockAndBoot = async () => {
    lockScreen.hidden = true;
    shell.hidden = false;
    if (!appLoaded) {
      appLoaded = true;
      await import(entry);
      attachLockButton(lockSite);
    }
  };

  try {
    if (constantTimeEqual(sessionStorage.getItem(SESSION_KEY) || '', proof)) {
      await unlockAndBoot();
      return;
    }
  } catch { /* ignore */ }

  const form = document.getElementById('site-lock-form');
  const input = document.getElementById('site-lock-key');
  const submitBtn = document.getElementById('site-lock-submit');
  const errEl = document.getElementById('site-lock-err');
  if (input) input.focus();

  form?.addEventListener('submit', async event => {
    event.preventDefault();
    if (!input || !submitBtn) return;
    const code = input.value;
    if (errEl) errEl.textContent = '';
    submitBtn.disabled = true;
    try {
      const ok = await verifySitePassword(code);
      if (!ok) {
        if (errEl) errEl.textContent = 'Wrong password.';
        input.value = '';
        input.focus();
        return;
      }
      try { sessionStorage.setItem(SESSION_KEY, proof); } catch { /* ignore */ }
      input.value = '';
      await unlockAndBoot();
    } finally {
      submitBtn.disabled = false;
    }
  });
}

mountGate();

// Showcase: a row of colourful, tilt-on-hover tiles across the top of the app.
// Each tile is a real link into a section, so one click opens the work.
// Pure CSS 3D transforms plus a pointer handler. No libraries, no network.

const TILES = [
  { hash: '#hackathons', title: 'Hackathons', kicker: 'Deadlines & rules', icon: '🏁', from: '#2d4fd8', to: '#7c3aed' },
  { hash: '#calendar', title: 'Calendar', kicker: 'Month, week, agenda', icon: '📅', from: '#0ea5e9', to: '#2563eb' },
  { hash: '#explore', title: 'Explore', kicker: 'Filter every event', icon: '🔎', from: '#10b981', to: '#0d9488' },
  { hash: '#atlas', title: 'Atlas', kicker: '61 opportunities', icon: '🗺️', from: '#f59e0b', to: '#ea580c' },
  { hash: '#map', title: 'Node map', kicker: 'Interactive graph', icon: '🕸️', from: '#ec4899', to: '#db2777' },
  { hash: '#workspace', title: 'Workspace', kicker: 'Messy notes → spaces', icon: '🧭', from: '#6366f1', to: '#4f46e5' },
  { hash: '#agent', title: 'Agent queue', kicker: 'Reminders & next steps', icon: '🤖', from: '#14b8a6', to: '#0891b2' },
  { hash: '#open-source', title: 'Open source', kicker: 'Contributions', icon: '🌱', from: '#84cc16', to: '#16a34a' },
];

const STYLE = `
.showcase{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:14px;margin:16px 0 22px;perspective:900px}
.showcase-tile{position:relative;display:block;border-radius:18px;padding:18px 16px 16px;min-height:118px;color:#fff;text-decoration:none;
  background:linear-gradient(135deg,var(--from),var(--to));box-shadow:0 14px 30px -12px rgba(0,0,0,.45);
  transform-style:preserve-3d;transition:transform .18s ease,box-shadow .18s ease;will-change:transform}
.showcase-tile:hover{box-shadow:0 22px 40px -14px rgba(0,0,0,.55)}
.showcase-tile::after{content:"";position:absolute;inset:0;border-radius:18px;background:radial-gradient(circle at var(--gx,30%) var(--gy,20%),rgba(255,255,255,.35),transparent 55%);pointer-events:none;opacity:0;transition:opacity .2s}
.showcase-tile:hover::after{opacity:1}
.showcase-icon{font-size:26px;display:block;transform:translateZ(30px);filter:drop-shadow(0 6px 8px rgba(0,0,0,.3))}
.showcase-title{display:block;margin-top:10px;font-weight:800;font-size:16px;transform:translateZ(22px)}
.showcase-kicker{display:block;margin-top:4px;font-size:12px;opacity:.9;transform:translateZ(14px)}
.showcase-tile:focus-visible{outline:3px solid #fff;outline-offset:3px}
@media (prefers-reduced-motion: reduce){.showcase-tile{transition:none}}
`;

function tiltHandler(tile) {
  tile.addEventListener('pointermove', event => {
    const r = tile.getBoundingClientRect();
    const x = (event.clientX - r.left) / r.width;
    const y = (event.clientY - r.top) / r.height;
    const rx = (0.5 - y) * 14;
    const ry = (x - 0.5) * 16;
    tile.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
    tile.style.setProperty('--gx', (x * 100).toFixed(1) + '%');
    tile.style.setProperty('--gy', (y * 100).toFixed(1) + '%');
  });
  tile.addEventListener('pointerleave', () => {
    tile.style.transform = '';
  });
}

export function mountShowcase() {
  if (!document.head || !document.body) return; // not a browser page (test stubs)
  if (document.getElementById('showcase')) return;
  const style = document.createElement('style');
  style.id = 'showcase-style';
  style.textContent = STYLE;
  document.head.append(style);

  const row = document.createElement('nav');
  row.id = 'showcase';
  row.className = 'showcase';
  row.setAttribute('aria-label', 'Dayboard sections');
  for (const t of TILES) {
    const a = document.createElement('a');
    a.className = 'showcase-tile';
    a.href = t.hash;
    a.style.setProperty('--from', t.from);
    a.style.setProperty('--to', t.to);
    const icon = document.createElement('span');
    icon.className = 'showcase-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = t.icon;
    const title = document.createElement('span');
    title.className = 'showcase-title';
    title.textContent = t.title;
    const kicker = document.createElement('span');
    kicker.className = 'showcase-kicker';
    kicker.textContent = t.kicker;
    a.append(icon, title, kicker);
    tiltHandler(a);
    row.append(a);
  }
  const content = document.getElementById("content");
  const anchor = document.getElementById("topics") || content;
  anchor?.parentNode?.insertBefore(row, anchor);
}

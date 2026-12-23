// Showcase: a row of colourful, tilt-on-hover tiles across the top of the app.
// Each tile is a real link into a section, so one click opens the work.
// Pure CSS 3D transforms plus a pointer handler. No libraries, no network.

const TILES = [
  { hash: '#hackathons', title: 'Hackathons', kicker: 'Deadlines & rules', icon: '🏁', from: '#2746c7', to: '#6d28d9' },
  { hash: '#calendar', title: 'Calendar', kicker: 'Month, week, agenda', icon: '📅', from: '#0369a1', to: '#1d4ed8' },
  { hash: '#explore', title: 'Explore', kicker: 'Filter every event', icon: '🔎', from: '#047857', to: '#0f766e' },
  { hash: '#atlas', title: 'Atlas', kicker: '61 opportunities', icon: '🗺️', from: '#b45309', to: '#c2410c' },
  { hash: '#map', title: 'Node map', kicker: 'Interactive graph', icon: '🕸️', from: '#be185d', to: '#9d174d' },
  { hash: '#workspace', title: 'Workspace', kicker: 'Messy notes → spaces', icon: '🧭', from: '#4338ca', to: '#3730a3' },
  { hash: '#agent', title: 'Agent queue', kicker: 'Reminders & next steps', icon: '🤖', from: '#0f766e', to: '#0e7490' },
  { hash: '#open-source', title: 'Open source', kicker: 'Contributions', icon: '🌱', from: '#3f6212', to: '#15803d' },
];

const STYLE = `
#content{scroll-margin-top:84px}
.showcase{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin:16px 0 22px;width:100%;max-width:100%;box-sizing:border-box;perspective:900px}
.showcase-tile{position:relative;display:block;min-width:0;max-width:100%;box-sizing:border-box;overflow:hidden;overflow-wrap:anywhere;border-radius:18px;padding:20px 20px 18px;min-height:118px;color:#fff;text-decoration:none;text-shadow:0 1px 2px rgba(0,0,0,.22);
  background:linear-gradient(135deg,var(--from),var(--to));box-shadow:0 14px 30px -12px rgba(0,0,0,.45);
  transform-style:preserve-3d;transition:transform .18s ease,box-shadow .18s ease;will-change:transform}
.showcase-tile:hover,.showcase-tile:focus-visible{color:#fff;box-shadow:0 22px 40px -14px rgba(0,0,0,.55)}
.showcase-tile::after{content:"";position:absolute;inset:0;border-radius:18px;background:radial-gradient(circle at var(--gx,30%) var(--gy,20%),rgba(255,255,255,.3),transparent 55%);pointer-events:none;opacity:0;transition:opacity .2s}
.showcase-tile:hover::after{opacity:1}
.showcase-icon{font-size:26px;display:block;filter:drop-shadow(0 6px 8px rgba(0,0,0,.3))}
.showcase-title{display:block;margin-top:10px;font-weight:800;font-size:16px;line-height:1.25}
.showcase-kicker{display:block;margin-top:4px;font-size:12px;opacity:.96;line-height:1.35}
.showcase-tile:focus-visible{outline:3px solid var(--cobalt,#1c3aa9);outline-offset:3px}
@media (max-width:900px){.showcase{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}}
@media (max-width:520px){.showcase{gap:10px;margin:14px 0 18px}.showcase-tile{padding:14px 14px 12px;min-height:96px;border-radius:14px}.showcase-title{font-size:15px}}
@media (max-width:360px){.showcase{grid-template-columns:minmax(0,1fr)}}
@media (prefers-reduced-motion: reduce){.showcase-tile{transition:none}}
`;

const prefersReducedMotion = () => Boolean(globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches);

function tiltHandler(tile) {
  const reset = () => { tile.style.transform = ''; };
  tile.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch' || prefersReducedMotion()) return;
    const r = tile.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const x = (event.clientX - r.left) / r.width;
    const y = (event.clientY - r.top) / r.height;
    const rx = (0.5 - y) * 14;
    const ry = (x - 0.5) * 16;
    tile.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
    tile.style.setProperty('--gx', (x * 100).toFixed(1) + '%');
    tile.style.setProperty('--gy', (y * 100).toFixed(1) + '%');
  });
  tile.addEventListener('pointerleave', reset);
  tile.addEventListener('pointercancel', reset);
  tile.addEventListener('blur', reset);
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
    a.addEventListener('click', () => {
      requestAnimationFrame(() => {
        const target = document.getElementById('content');
        if (!target) return;
        target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
      });
    });
    row.append(a);
  }
  const content = document.getElementById("content");
  const anchor = document.getElementById("topics") || content;
  anchor?.parentNode?.insertBefore(row, anchor);
}

// Showcase: a row of colourful, tilt-on-hover tiles across the top of the app.
// Each tile is a real link into a section, so one click opens the work.
// Pure CSS 3D transforms plus a pointer handler. No libraries, no network.

const TILES = [
  { hash: '#hackathons', title: 'Hackathons', kicker: 'Deadlines & rules', icon: '🏁', img: './assets/3d/hackathons.webp', from: '#2e38c9', to: '#6d28d9' },
  { hash: '#calendar', title: 'Calendar', kicker: 'Month, week, agenda', icon: '📅', img: './assets/3d/calendar.webp', from: '#0b5dc2', to: '#1d4ed8' },
  { hash: '#explore', title: 'Explore', kicker: 'Filter every event', icon: '🔎', img: './assets/3d/explore.webp', from: '#047857', to: '#0f766e' },
  { hash: '#atlas', title: 'Atlas', kicker: '61 opportunities', icon: '🗺️', img: './assets/3d/atlas.webp', from: '#b84b0a', to: '#9a3412' },
  { hash: '#map', title: 'Node map', kicker: 'Interactive graph', icon: '🕸️', img: './assets/3d/nodemap.webp', from: '#b51756', to: '#831843' },
  { hash: '#workspace', title: 'Workspace', kicker: 'Messy notes → spaces', icon: '🧭', img: './assets/3d/workspace.webp', from: '#3e35bd', to: '#312e81' },
  { hash: '#agent', title: 'Agent queue', kicker: 'Reminders & next steps', icon: '🤖', img: './assets/3d/agent.webp', from: '#0d7482', to: '#0e7490' },
  { hash: '#open-source', title: 'Open source', kicker: 'Contributions', icon: '🌱', img: './assets/3d/opensource.webp', from: '#2b711e', to: '#166534' },
];

const STYLE = `
#content{scroll-margin-top:84px}
.showcase{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin:14px 0 18px;width:100%;max-width:100%;box-sizing:border-box}
.showcase-tile{position:relative;display:grid;grid-template-columns:52px minmax(0,1fr);align-items:center;gap:12px;min-width:0;max-width:100%;box-sizing:border-box;overflow:hidden;overflow-wrap:anywhere;border-radius:16px;padding:13px 15px;min-height:86px;color:#fff;text-decoration:none;text-shadow:0 1px 2px rgba(0,0,0,.22);
  border:1px solid rgba(255,255,255,.2);
  background:linear-gradient(145deg,var(--from),var(--to));
  box-shadow:inset 0 1px 0 rgba(255,255,255,.28),0 6px 18px -6px rgba(17,23,45,.32);
  transition:transform .16s ease,box-shadow .16s ease}
.showcase-tile:hover,.showcase-tile:focus-visible{color:#fff;transform:translateY(-2px);box-shadow:inset 0 1px 0 rgba(255,255,255,.36),0 12px 26px -8px rgba(17,23,45,.42)}
.showcase-tile:active{transform:translateY(0)}
.showcase-tile::after{content:"";position:absolute;inset:0;border-radius:16px;background:radial-gradient(circle at var(--gx,30%) var(--gy,20%),rgba(255,255,255,.24),transparent 58%);pointer-events:none;opacity:0;transition:opacity .2s}
.showcase-tile:hover::after{opacity:1}
.showcase-media{width:52px;height:52px;border-radius:13px;overflow:hidden;border:1px solid rgba(255,255,255,.28);box-shadow:0 6px 14px rgba(0,0,0,.28);transition:transform .16s ease;flex-shrink:0}
.showcase-tile:hover .showcase-media{transform:scale(1.04)}
.showcase-img{width:100%;height:100%;object-fit:cover;display:block}
.showcase-copy{min-width:0}
.showcase-title{display:block;font-weight:750;font-size:15px;line-height:1.2}
.showcase-kicker{display:block;margin-top:3px;font-size:12px;opacity:.92;line-height:1.35}
.showcase-tile:focus-visible{outline:3px solid var(--cobalt,#1c3aa9);outline-offset:3px}
@media (max-width:960px){.showcase{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}}
@media (max-width:760px){
  .showcase{display:flex;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch;scroll-snap-type:x proximity;gap:10px;margin:10px 0 12px;padding-bottom:4px}
  .showcase::-webkit-scrollbar{display:none}
  .showcase-tile{flex:0 0 205px;scroll-snap-align:start;grid-template-columns:42px minmax(0,1fr);gap:10px;padding:10px 12px;min-height:68px;border-radius:14px}
  .showcase-media{width:42px;height:42px;border-radius:10px}
  .showcase-title{font-size:13.5px}
  .showcase-kicker{font-size:11px}
}
@media (prefers-reduced-motion: reduce){.showcase-tile,.showcase-media{transition:none}}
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
    const rx = 6 + (0.5 - y) * 14;
    const ry = -1.5 + (x - 0.5) * 16;
    tile.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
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

    const media = document.createElement('span');
    media.className = 'showcase-media';
    media.setAttribute('aria-hidden', 'true');
    const img = document.createElement('img');
    img.className = 'showcase-img';
    img.src = t.img;
    img.alt = '';
    img.width = 58;
    img.height = 58;
    img.loading = 'eager';
    img.decoding = 'async';
    media.append(img);

    const copy = document.createElement('span');
    copy.className = 'showcase-copy';
    const title = document.createElement('span');
    title.className = 'showcase-title';
    title.textContent = t.title;
    const kicker = document.createElement('span');
    kicker.className = 'showcase-kicker';
    kicker.textContent = t.kicker;
    copy.append(title, kicker);

    a.append(media, copy);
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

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
.showcase{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin:18px 0 26px;width:100%;max-width:100%;box-sizing:border-box;perspective:1100px}
.showcase-tile{position:relative;display:grid;grid-template-columns:58px minmax(0,1fr);align-items:center;gap:14px;min-width:0;max-width:100%;box-sizing:border-box;overflow:visible;overflow-wrap:anywhere;border-radius:20px;padding:16px 18px;min-height:102px;color:#fff;text-decoration:none;text-shadow:0 1px 2px rgba(0,0,0,.28);
  border:1px solid rgba(255,255,255,.22);
  background:linear-gradient(145deg,var(--from),var(--to));
  box-shadow:inset 0 1px 0 rgba(255,255,255,.38),inset 0 -2px 0 rgba(0,0,0,.22),0 6px 0 rgba(15,20,42,.38),0 18px 34px -10px rgba(0,0,0,.46);
  transform:perspective(900px) rotateX(6deg) rotateY(-1.5deg);
  transform-style:preserve-3d;transition:transform .2s cubic-bezier(.2,.8,.2,1),box-shadow .2s ease;will-change:transform}
.showcase-tile:hover,.showcase-tile:focus-visible{color:#fff;box-shadow:inset 0 1px 0 rgba(255,255,255,.48),0 9px 0 rgba(15,20,42,.42),0 26px 46px -12px rgba(0,0,0,.58)}
.showcase-tile:active{transform:perspective(900px) rotateX(2deg) translateY(4px) !important;box-shadow:inset 0 1px 0 rgba(255,255,255,.25),0 2px 0 rgba(15,20,42,.4),0 8px 16px rgba(0,0,0,.4)}
.showcase-tile::after{content:"";position:absolute;inset:0;border-radius:20px;background:radial-gradient(circle at var(--gx,30%) var(--gy,20%),rgba(255,255,255,.32),transparent 58%);pointer-events:none;opacity:0;transition:opacity .2s}
.showcase-tile:hover::after{opacity:1}
.showcase-media{width:58px;height:58px;border-radius:15px;overflow:hidden;border:1px solid rgba(255,255,255,.32);box-shadow:0 10px 20px rgba(0,0,0,.38),inset 0 1px 0 rgba(255,255,255,.45);transform:translateZ(26px) rotateX(4deg) rotateY(-4deg);transition:transform .2s ease;flex-shrink:0}
.showcase-tile:hover .showcase-media{transform:translateZ(36px) rotateX(8deg) rotateY(-6deg) scale(1.06)}
.showcase-img{width:100%;height:100%;object-fit:cover;display:block}
.showcase-copy{min-width:0;transform:translateZ(14px)}
.showcase-title{display:block;font-weight:800;font-size:15.5px;line-height:1.2}
.showcase-kicker{display:block;margin-top:4px;font-size:12px;opacity:.94;line-height:1.35}
.showcase-tile:focus-visible{outline:3px solid var(--cobalt,#1c3aa9);outline-offset:3px}
@media (max-width:960px){.showcase{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}}
@media (max-width:520px){.showcase{gap:11px;margin:14px 0 18px}.showcase-tile{grid-template-columns:48px minmax(0,1fr);gap:11px;padding:13px 14px;min-height:86px;border-radius:16px}.showcase-media{width:48px;height:48px;border-radius:12px}.showcase-title{font-size:14.5px}}
@media (max-width:360px){.showcase{grid-template-columns:minmax(0,1fr)}}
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

const RESOURCES_KEY = 'dayboard-resources-v1';

export const gameDevEngines = [
  {
    id:'unreal-engine',
    name:'Unreal Engine (UE5)',
    role:'Primary Game Engine · PC, Mobile & High-End 3D',
    summary:'Blueprints visual scripting + C++ gameplay systems, Lumen/Nanite rendering, Enhanced Input, and cross-platform packaging for Steam, Google Play Store, and iOS App Store.',
    url:'https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-engine-5-5-documentation',
    linkLabel:'UE Docs ↗'
  },
  {
    id:'blender',
    name:'Blender 3D',
    role:'3D Modeling, Rigging, Sculpting & Texturing',
    summary:'Create low/high-poly meshes, UV maps, PBR materials, armatures, and animations, then export cleanly via FBX (for Unreal Engine & Roblox Studio) and glTF/GLB (for Browser Games).',
    url:'https://docs.blender.org/manual/en/latest/',
    linkLabel:'Blender Manual ↗'
  },
  {
    id:'roblox-studio',
    name:'Roblox Game Dev (Roblox Studio)',
    role:'Under Game Development · UGC & Live Multiplayer',
    summary:'Build and publish multiplayer experiences in Luau using Roblox Studio, import custom 3D models & rigs from Blender, configure Creator Hub analytics/badges, and ship toward DevEx.',
    url:'https://create.roblox.com/docs',
    linkLabel:'Roblox Creator Docs ↗'
  }
];

export const publishingStores = [
  {
    id:'play-store',
    name:'Google Play Store',
    category:'Mobile · Android',
    stack:'Unreal Engine + Blender',
    summary:'Package signed `.aab` Android App Bundles in Unreal Engine, configure Play Console store listings, age ratings, closed testing tracks, and Play Games Services.',
    url:'https://play.google.com/console/about/',
    linkLabel:'Play Console ↗'
  },
  {
    id:'ios-app-store',
    name:'iOS App Store',
    category:'Mobile · iOS / iPadOS',
    stack:'Unreal Engine + Blender',
    summary:'Build and archive `.ipa` binaries via Unreal Engine + Xcode, set up TestFlight beta builds, provisioning profiles, and submit for App Store Review.',
    url:'https://developer.apple.com/app-store-connect/',
    linkLabel:'App Store Connect ↗'
  },
  {
    id:'steam',
    name:'Steam',
    category:'PC · Windows / Linux',
    stack:'Unreal Engine + Blender',
    summary:'Set up Steamworks partner app ID, SteamPipe depots/builds, Steam Input/Achievements SDK integration, Coming Soon wishlist page, and full PC launch.',
    url:'https://partner.steamgames.com/',
    linkLabel:'Steamworks ↗'
  },
  {
    id:'browser-game',
    name:'Browser Game',
    category:'Web · Instant Play',
    stack:'Blender (.glb) + WebGL / HTML5 / Unreal / Three.js',
    summary:'Ship an instant zero-install browser game on itch.io, CrazyGames, Poki, or your own static domain using Blender `.glb` 3D assets and WebGL/WebGPU.',
    url:'https://itch.io/developers',
    linkLabel:'itch.io Dev ↗'
  },
  {
    id:'roblox-platform',
    name:'Roblox Game Dev (Roblox)',
    category:'Game Development · Roblox Platform',
    stack:'Roblox Studio (Luau) + Blender',
    summary:'Publish a playable public Roblox experience under Game Development with custom Blender meshes, Luau game loop, Gamepasses, and live retention telemetry.',
    url:'https://create.roblox.com/',
    linkLabel:'Creator Hub ↗'
  }
];

export const defaultBucketList = [
  {
    id:'bl-unreal-blender-core',
    category:'Game Development · Engine & 3D',
    platform:'Unreal Engine & Blender',
    title:'Master Unreal Engine + Blender asset pipeline (model, rig, UV, PBR → UE5 packaged build)',
    note:'Create original 3D character/environment in Blender and bring it cleanly into Unreal Engine with working gameplay.'
  },
  {
    id:'bl-roblox-game-dev',
    category:'Game Development · Roblox Game Dev',
    platform:'Roblox Game Dev',
    title:'Build and publish a complete Roblox game (Roblox Studio + Luau + Blender 3D assets)',
    note:'Dedicated Roblox Game Dev milestone: playable core loop, UI, saves/DataStore, and public Roblox release.'
  },
  {
    id:'bl-play-store',
    category:'Game Development · Stores & Publishing',
    platform:'Play Store',
    title:'Ship an Unreal Engine + Blender game to Google Play Store',
    note:'Generate signed AAB build, pass Play Console closed testing, and publish live on Google Play Store.'
  },
  {
    id:'bl-ios-app-store',
    category:'Game Development · Stores & Publishing',
    platform:'iOS App Store',
    title:'Ship an Unreal Engine + Blender game to iOS App Store',
    note:'Archive iOS build via Xcode, run TestFlight beta, and publish live on Apple iOS App Store.'
  },
  {
    id:'bl-steam',
    category:'Game Development · Stores & Publishing',
    platform:'Steam',
    title:'Launch an Unreal Engine + Blender PC game on Steam',
    note:'Register Steamworks App ID, upload SteamPipe builds, add achievements/store capsule art, and release on Steam.'
  },
  {
    id:'bl-browser-game',
    category:'Game Development · Stores & Publishing',
    platform:'Browser Game',
    title:'Publish a playable Browser Game using Blender 3D assets (WebGL / HTML5 / itch.io)',
    note:'Optimize Blender .glb assets for 60 FPS in-browser play and deploy live as an instant Browser Game.'
  }
];

export const extraExternalResources = [
  {
    id:'ext-ossium',
    name:'Ossium',
    url:'https://ossium.in/',
    tag:'Open Source Hub · Free (No Login)',
    sublinks:[
      {label:'Search Home', url:'https://ossium.in/home'},
      {label:'Bounties', url:'https://ossium.in/home/bounties'},
      {label:'Issues', url:'https://ossium.in/home/issues'},
      {label:'GSoC Orgs', url:'https://ossium.in/home/gsoc'},
      {label:'YC OSS', url:'https://ossium.in/home/yc-oss'},
      {label:'Repo Analyzer', url:'https://ossium.in/home/repo-analyzer'}
    ],
    explanation:'The ultimate hub for open-source contributors (1,500+ developers, free & no login required). Discover hand-picked open-source projects, good first issues, trending repos, YC-backed OSS, GSoC orgs, OSS programs, Web3/self-hostable repos, and open-source bounties — plus built-in Repo Analyzer, Alerts, Timelines, GitHub Selfbot, and Ossistant.'
  },
  {
    id:'ext-didi-secrets-vault',
    name:'Didi Secrets Vault',
    url:'https://didi-secrets-vault.vercel.app/',
    tag:'Tool · Secrets',
    sublinks:[],
    explanation:'Didi Secrets Vault, added as a personal resource link.'
  },
  {
    id:'ext-mergana',
    name:'Mergana',
    url:'https://mergana.cv/',
    tag:'Open Source · Repo Analyzer',
    sublinks:[
      {label:'Repository analyzer', url:'https://mergana.cv/#analyzer'},
      {label:'Organizations', url:'https://mergana.cv/#orgs'},
      {label:'Compare repos', url:'https://mergana.cv/#compare'},
      {label:'Contribution tracker', url:'https://mergana.cv/#tracker'}
    ],
    explanation:'Mergana is a free open-source assistant that analyses a public GitHub repository before you contribute: how recently it is active, how often pull requests are merged, whether someone already has an open draft PR for an issue, and who the real human maintainers are. It also indexes about 665 mentorship organisations (GSoC, LFX Mentorship, Outreachy, MLH Fellowship, Summer of Bitcoin, Season of KDE) and lets you compare up to three repositories side by side. Its workspace saves data in your browser only. Use it to choose a repository that actually merges code, so you don\'t spend days on a stale project or a duplicate fix. Its scores are its own estimates from public GitHub data, so check them against the repository yourself.'
  },
  {
    id:'ext-gsocprep',
    name:'GSoC Prep (GSoC Haven)',
    url:'https://www.gsocprep.xyz/',
    tag:'GSoC · Unofficial Prep Tool',
    sublinks:[
      {label:'Find repeated orgs (2024–2026)', url:'https://www.gsocprep.xyz/#finder'},
      {label:'2027 timeline', url:'https://www.gsocprep.xyz/#timeline'}
    ],
    explanation:'An unofficial community tool (no affiliation with Google or GSoC) that lists GSoC organisations from 2024–2026, filters them by tech stack and participation streak, shows live repository activity, and collects good first issues. It also has the 2027 GSoC timeline. Use it to find organisations that have run GSoC repeatedly before choosing where to contribute. Check its data against the official GSoC pages.'
  },
  {
    id:'ext-resourcehive',
    name:'ResourceHive',
    url:'https://resourcehive.dev/',
    tag:'Curated Dev Resources · Free (No Login)',
    sublinks:[
      {label:'Browse All (327+)', url:'https://resourcehive.dev/explore'},
      {label:'Placement Prep', url:'https://resourcehive.dev/paths/placement-prep'},
      {label:'This Week', url:'https://resourcehive.dev/this-week'},
      {label:'Student Deals (70)', url:'https://resourcehive.dev/student-deals'},
      {label:'Agent Skills', url:'https://resourcehive.dev/s/agent-skills'},
      {label:'Hackathons', url:'https://resourcehive.dev/hackathons'}
    ],
    explanation:'Hand-picked courses, sheets, research papers, tools, and books for developers and students (298–327+ free resources across 16 shelves: DSA, CS Core, System Design, AI Engineering, Agent Skills SKILL.md, Open Source, Security, Cloud/DevOps). Also tracks step-by-step placement prep paths, live hackathon/program deadlines, and 70 student deals (Google AI Plus, GitHub Student Pack, Figma Education).'
  },
  {
    id:'ext-free-hack-kit',
    name:'Free Hack Kit',
    url:'https://free-hack-kit.vercel.app/',
    tag:'Cybersecurity · 69 OSS Security Tools',
    sublinks:[
      {label:'Curator @27_bishal', url:'https://x.com/27_bishal'}
    ],
    explanation:'69 free open-source cybersecurity & ethical hacking tools curated by @27_bishal (each paired with a copyable AI setup prompt for ChatGPT, Claude, or Gemini) across Learn (OWASP Top 10, Juice Shop, WebGoat, DVWA, Google CTF), Network (Nmap, Wireshark, Zeek, Suricata, Pi-hole, OpenSnitch), Websites (ZAP, Nuclei, ffuf, httpx, Subfinder, mitmproxy, testssl.sh), Code & Cloud (Gitleaks, TruffleHog, Semgrep, CodeQL, Trivy, Prowler, Falco), Files & Apps (CyberChef, Ghidra, radare2, JADX, Volatility 3, Binwalk, YARA), Defense (Wazuh, CrowdSec, Lynis, osquery, Sigma), Privacy (KeePassXC, Bitwarden, Cryptomator, VeraCrypt, age, mkcert), plus in-browser File Checksum (SHA-256), Hex Viewer, and Log Analyzer.'
  }
];

function loadState() {
  try {
    const raw = JSON.parse(localStorage.getItem(RESOURCES_KEY) || '{}');
    return {
      checked: raw.checked && typeof raw.checked === 'object' ? raw.checked : {},
      notes: raw.notes && typeof raw.notes === 'object' ? raw.notes : {},
      custom: Array.isArray(raw.custom) ? raw.custom : [],
      customResources: Array.isArray(raw.customResources) ? raw.customResources : [],
      filter: typeof raw.filter === 'string' ? raw.filter : 'all'
    };
  } catch {
    return {checked:{}, notes:{}, custom:[], customResources:[], filter:'all'};
  }
}

function saveState(st) {
  try { localStorage.setItem(RESOURCES_KEY, JSON.stringify(st)); } catch {}
}

function el(tag, text = '', cls = '') {
  const n = document.createElement(tag);
  if (text) n.textContent = text;
  if (cls) n.className = cls;
  return n;
}

function extLink(label, url) {
  const a = el('a', label);
  a.href = url;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  return a;
}

function preserveScroll(fn) {
  const x = typeof window !== 'undefined' ? window.scrollX : 0;
  const y = typeof window !== 'undefined' ? window.scrollY : 0;
  fn();
  if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') window.scrollTo(x, y);
}

export function showResources(panel) {
  const st = loadState();
  const allBucket = [...defaultBucketList, ...st.custom];
  const doneCount = allBucket.filter(it => Boolean(st.checked[it.id])).length;

  const head = el('div', '', 'section-head');
  const titleWrap = el('div', '', 'row-actions');
  if (typeof document !== 'undefined') {
    const badge = document.createElement('img');
    badge.src = './assets/3d/gamedev.webp';
    badge.alt = '';
    badge.width = 40;
    badge.height = 40;
    badge.style.cssText = 'border-radius:10px;object-fit:cover;box-shadow:0 6px 14px rgba(17,23,45,.22)';
    titleWrap.append(badge);
  }
  titleWrap.append(el('h2', 'Resources, Game Development & Bucket List'));
  head.append(titleWrap);

  const intro = el(
    'p',
    'Central Game Development resources & shipping Bucket List: build with Unreal Engine, Blender, and Roblox Game Dev, and ship across Google Play Store, iOS App Store, Steam, and Browser Games.'
  );

  // 1. Game Development Engines & Tooling
  const engineHead = el('h3', 'Game Development Stack · Unreal Engine, Blender & Roblox Game Dev');
  const engineGrid = el('div', '', 'opp-grid');
  for (const eng of gameDevEngines) {
    const card = el('article', '', 'opp-card');
    const top = el('div', '', 'opp-card-top');
    top.append(el('span', eng.role, 'pill verified'));
    card.append(top, el('h4', eng.name, 'opp-card-title'), el('p', eng.summary, 'opp-card-sub'));
    const foot = el('div', '', 'opp-card-foot');
    foot.append(extLink(eng.linkLabel, eng.url));
    card.append(foot);
    engineGrid.append(card);
  }

  // 2. Target Storefronts & Platforms
  const storeHead = el('h3', 'Publishing Targets · Play Store, iOS App Store, Steam, Browser Game & Roblox');
  const storeGrid = el('div', '', 'opp-grid');
  for (const store of publishingStores) {
    const card = el('article', '', 'opp-card');
    const top = el('div', '', 'opp-card-top');
    top.append(el('span', store.category, 'pill'), el('span', store.stack, 'pill upcoming'));
    card.append(top, el('h4', store.name, 'opp-card-title'), el('p', store.summary, 'opp-card-sub'));
    const foot = el('div', '', 'opp-card-foot');
    foot.append(extLink(store.linkLabel, store.url));
    card.append(foot);
    storeGrid.append(card);
  }

  // 3. Bucket List with Tick-Mark Checkboxes
  const bucketHead = el('div', '', 'section-head');
  bucketHead.append(
    el('h3', 'Game Dev & Shipping Bucket List'),
    el('span', `${doneCount} / ${allBucket.length} ticked`, 'pill ' + (doneCount === allBucket.length ? 'done' : 'upcoming'))
  );

  const filterBar = el('div', '', 'chip-bar');
  const filterDefs = [
    ['all', `All (${allBucket.length})`],
    ['todo', `Remaining (${allBucket.length - doneCount})`],
    ['done', `Ticked (${doneCount})`],
    ['roblox', 'Roblox Game Dev'],
    ['stores', 'Play Store · iOS · Steam · Browser'],
    ['tools', 'Unreal Engine & Blender']
  ];
  for (const [key, label] of filterDefs) {
    const chip = el('button', label, 'chip');
    chip.type = 'button';
    chip.setAttribute('aria-pressed', String(st.filter === key));
    chip.addEventListener('click', () => {
      st.filter = key;
      saveState(st);
      preserveScroll(() => { panel.replaceChildren(); showResources(panel); });
    });
    filterBar.append(chip);
  }

  const visibleBucket = allBucket.filter(it => {
    const ticked = Boolean(st.checked[it.id]);
    if (st.filter === 'todo') return !ticked;
    if (st.filter === 'done') return ticked;
    if (st.filter === 'roblox') return /roblox/i.test(it.platform + ' ' + it.title + ' ' + it.category);
    if (st.filter === 'stores') return /play store|app store|steam|browser/i.test(it.platform + ' ' + it.title);
    if (st.filter === 'tools') return /unreal|blender/i.test(it.platform + ' ' + it.title);
    return true;
  });

  const bucketTbl = el('table');
  const thead = el('thead');
  const hr = el('tr');
  for (const h of ['Tick', 'Target / Platform', 'Bucket List Goal (Game Development)', 'Progress Notes', '']) hr.append(el('th', h));
  thead.append(hr);
  const tbody = el('tbody');

  for (const item of visibleBucket) {
    const ticked = Boolean(st.checked[item.id]);
    const tr = el('tr');

    const tickTd = el('td');
    const lbl = el('label', '', 'cc-check');
    const cb = el('input');
    cb.type = 'checkbox';
    cb.checked = ticked;
    cb.setAttribute('aria-label', 'Mark complete: ' + item.title);
    cb.addEventListener('change', () => {
      st.checked[item.id] = cb.checked;
      saveState(st);
      preserveScroll(() => { panel.replaceChildren(); showResources(panel); });
    });
    lbl.append(cb, el('span', ticked ? 'Done ✓' : 'Todo', 'pill ' + (ticked ? 'done' : '')));
    tickTd.append(lbl);

    const platTd = el('td');
    platTd.append(el('strong', item.platform || 'Game Dev'), el('span', item.category || 'Game Development', 'meta'));

    const goalTd = el('td');
    const titleEl = el('strong', item.title);
    if (ticked) titleEl.style.textDecoration = 'line-through';
    goalTd.append(titleEl);
    if (item.note) goalTd.append(el('span', item.note, 'meta'));

    const noteTd = el('td');
    const noteIn = el('input');
    noteIn.type = 'text';
    noteIn.value = st.notes[item.id] ?? '';
    noteIn.placeholder = 'Build link, milestone, store URL…';
    noteIn.setAttribute('aria-label', 'Notes for ' + item.title);
    noteIn.addEventListener('change', () => {
      st.notes[item.id] = noteIn.value.trim();
      saveState(st);
    });
    noteTd.append(noteIn);

    const actTd = el('td');
    if (item.custom) {
      const rem = el('button', 'Remove', 'danger-quiet');
      rem.type = 'button';
      rem.addEventListener('click', () => {
        st.custom = st.custom.filter(x => x.id !== item.id);
        delete st.checked[item.id];
        delete st.notes[item.id];
        saveState(st);
        preserveScroll(() => { panel.replaceChildren(); showResources(panel); });
      });
      actTd.append(rem);
    }

    tr.append(tickTd, platTd, goalTd, noteTd, actTd);
    tbody.append(tr);
  }
  bucketTbl.append(thead, tbody);

  // Add custom bucket list goal form
  const addForm = el('form', '', 'cc-inline');
  const goalInput = el('input');
  goalInput.type = 'text';
  goalInput.required = true;
  goalInput.placeholder = 'Add bucket list milestone (e.g. Ship co-op horror game on Steam with Unreal Engine 5)…';
  goalInput.setAttribute('aria-label', 'New bucket list item');
  const platInput = el('input');
  platInput.type = 'text';
  platInput.placeholder = 'Platform (Play Store, iOS, Steam, Browser, Roblox)…';
  platInput.setAttribute('aria-label', 'Platform or stack');
  platInput.style.maxWidth = '240px';
  const addBtn = el('button', '+ Add to Bucket List', 'primary');
  addBtn.type = 'submit';
  addForm.append(goalInput, platInput, addBtn);
  addForm.addEventListener('submit', e => {
    e.preventDefault();
    const t = goalInput.value.trim();
    if (!t) return;
    st.custom.push({
      id: 'bl-custom-' + (typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : Date.now()),
      category: 'Game Development · Custom',
      platform: platInput.value.trim() || 'Game Development',
      title: t,
      note: '',
      custom: true
    });
    saveState(st);
    preserveScroll(() => { panel.replaceChildren(); showResources(panel); });
  });

  // 4. Extra Resources Box (Left: navigation link, Side: explanation of what the external site is for)
  const extraHead = el('h3', 'Extra Resources');
  const extraIntro = el('p', 'External developer & open-source platforms: navigation link on the left, plain-text explanation of what the site is for alongside it.', 'meta');
  const extraBox = el('div', '', 'extra-res-box');

  const appendExtraRow = (entry, customId = '') => {
    const row = el('div', '', 'extra-res-row');
    const navCol = el('div', '', 'extra-res-nav');
    const mainLink = extLink(entry.name + ' ↗', entry.url);
    mainLink.className = 'extra-res-link';
    navCol.append(mainLink);
    if (entry.sublinks?.length) {
      const subWrap = el('div', '', 'extra-res-sublinks');
      for (const s of entry.sublinks) subWrap.append(extLink(s.label, s.url));
      navCol.append(subWrap);
    }
    if (customId) {
      const rem = el('button', 'Remove', 'danger-quiet');
      rem.type = 'button';
      rem.addEventListener('click', () => {
        st.customResources = st.customResources.filter(x => x.id !== customId);
        saveState(st);
        preserveScroll(() => { panel.replaceChildren(); showResources(panel); });
      });
      navCol.append(rem);
    }

    const descCol = el('div', '', 'extra-res-desc');
    const titleLine = el('div', '', 'row-actions');
    titleLine.append(el('strong', entry.name));
    if (entry.tag) titleLine.append(el('span', entry.tag, 'pill'));
    descCol.append(titleLine, el('p', entry.explanation || entry.url));

    row.append(navCol, descCol);
    extraBox.append(row);
  };

  for (const ext of extraExternalResources) appendExtraRow(ext);
  for (const r of st.customResources) {
    appendExtraRow({name: r.title, url: r.url, tag: r.tag || 'Extra Resource', explanation: r.explanation || 'Custom external resource saved in this browser.'}, r.id);
  }

  const resForm = el('form', '', 'cc-inline');
  const resTitle = el('input');
  resTitle.type = 'text';
  resTitle.required = true;
  resTitle.placeholder = 'External site name (e.g. Roadmap.sh, Shadertoy)…';
  resTitle.setAttribute('aria-label', 'Resource title');
  const resUrl = el('input');
  resUrl.type = 'url';
  resUrl.required = true;
  resUrl.placeholder = 'https://...';
  resUrl.setAttribute('aria-label', 'Resource URL');
  const resExplain = el('input');
  resExplain.type = 'text';
  resExplain.placeholder = 'What this external site is for (plain-text explanation)…';
  resExplain.setAttribute('aria-label', 'Resource explanation');
  const resTag = el('input');
  resTag.type = 'text';
  resTag.placeholder = 'Tag (OSS, Game Dev…)';
  resTag.setAttribute('aria-label', 'Resource tag');
  resTag.style.maxWidth = '170px';
  const resBtn = el('button', '+ Add Extra Resource', 'primary');
  resBtn.type = 'submit';
  resForm.append(resTitle, resUrl, resExplain, resTag, resBtn);
  resForm.addEventListener('submit', e => {
    e.preventDefault();
    const t = resTitle.value.trim();
    const u = resUrl.value.trim();
    if (!t || !/^https?:\/\//i.test(u)) return;
    st.customResources.push({
      id: 'res-' + (typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : Date.now()),
      title: t,
      url: u,
      explanation: resExplain.value.trim(),
      tag: resTag.value.trim() || 'Extra Resource'
    });
    saveState(st);
    preserveScroll(() => { panel.replaceChildren(); showResources(panel); });
  });

  panel.append(
    head,
    intro,
    engineHead,
    engineGrid,
    storeHead,
    storeGrid,
    bucketHead,
    filterBar,
    bucketTbl,
    addForm,
    extraHead,
    extraIntro,
    extraBox,
    resForm
  );
}

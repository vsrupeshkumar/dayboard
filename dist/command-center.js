// Command center: proactive agent queue, repo ↔ hackathon map, linked accounts, social posting,
// research papers and the live clock. Everything private stays in this browser's localStorage.
import {GITHUB_OWNER, extractClaims, mapReposToHackathons, newRepoUrl, readmeStarter} from './repo-map.js';
import {repoSnapshot} from './repo-snapshot.js';
import {profiles} from './profiles.js';
import {solveOptimalSchedule} from './scheduler.js';

const key = 'dayboard-command-v1';
const SITE = 'https://to-do-list-jet-omega.vercel.app';
const X_HANDLE = 'VICTRV0ND00M';

const defaults = () => ({
  accounts:[], platforms:{}, registrations:{}, repoScan:null, posts:[], papers:[],
  notify:false, notified:{}, googleClientId:'', place:null,
  bountyAccounts:[], removedSeeds:[],
  hoursPerDay:4, customTasks:[]
});
// Public accounts the owner gave us; added once, and stay removed if the owner removes them.
const bountySeeds = [
  {id:'ywh-victrvondoom',platform:'YesWeHack',handle:'victrvondoom',url:'https://yeswehack.com/hunters/victrvondoom',email:'',status:'active',note:''},
  {id:'hackenproof-victrvondoom',platform:'HackenProof',handle:'victrvondoom',url:'https://hackenproof.com/hackers/victrvondoom',email:'',status:'active',note:''}
];
const githubAccountCatalog = [
  ['mysoccerspacezone@gmail.com','vishwarup2925'],
  ['vishwajithvijayakumar@gmail.com','vishwajithtech'],
  ['vsrupeshoffl@gmail.com','rupeshkumarvs'],
  ['svijaysvijaysvijay@gmail.com','iamquantbtw'],
  ['vijayakumarsakthi27@gmail.com','victrvondoom'],
  ['vijayakumarsasikalarupeshkumar@gmail.com','vsrupeshkumar'],
  ['vijaysakthi410@gmail.com','vsrupeshkumar-tech'],
  ['vijayakumarsakthivel3@gmail.com','rupeshkumar-vs'],
  ['ruphexstores@gmail.com','updatingmyhim'],
  ['esasikumar99@gmail.com','vs-rupeshkumar'],
  ['sasikala.rupesh@gmail.com','team-bughuters'],
  ['sasi.rupesh@gmail.com','vishwajithvs'],
  ['asvishwarup@gmail.com','bangerprojects'],
  ['sasikala.vishwajith@gmail.com','bughunter-rupesh'],
  ['vsrupeshkumar29@gmail.com','vsrupeshkumar29'],
  ['wemakedevsteam@gmail.com','opensource-devs'],
  ['suseelasakthi55@gmail.com','teamosscontributors'],
  ['opensourcerupesh@gmail.com','opensourcerupesh']
];
function seedBounty() {
  for (const seed of bountySeeds) {
    if (!state.bountyAccounts.some(acc => acc.id === seed.id) && !state.removedSeeds.includes(seed.id)) state.bountyAccounts.push({...seed});
  }
  for (const [email,username] of githubAccountCatalog) {
    const id = 'gh-acc-' + username;
    if (!state.accounts.some(acc => acc.email === email || acc.id === id) && !state.removedSeeds.includes(id)) {
      state.accounts.push({id,email,label:'GitHub · ' + username});
    }
  }
}
let state = defaults();
function load() {
  state = defaults();
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? '{}');
    if (!saved || typeof saved !== 'object') return;
    for (const [name,value] of Object.entries(defaults())) {
      const got = saved[name];
      if (Array.isArray(value)) state[name] = Array.isArray(got) ? got : value;
      else if (value === null) state[name] = got && typeof got === 'object' ? got : null;
      else if (typeof value === 'object') state[name] = got && typeof got === 'object' && !Array.isArray(got) ? got : value;
      else if (typeof value === typeof got) state[name] = got;
    }
  } catch { /* storage unavailable or corrupt: start clean */ }
}
function save() {
  try { localStorage.setItem(key,JSON.stringify(state)); } catch { /* quota or private mode */ }
}
load();
seedBounty();

// ---------- small DOM helpers (same class names as the rest of Dayboard) ----------
function el(tag,text = '',className = '') {
  const node = document.createElement(tag);
  node.textContent = text;
  node.className = className;
  return node;
}
function btn(text,action,className = '') {
  const node = el('button',text,className);
  node.type = 'button';
  node.addEventListener('click',action);
  return node;
}
function a(text,href) {
  const node = el('a',text);
  node.href = href;
  if (/^https?:\/\//.test(href)) { node.target = '_blank'; node.rel = 'noopener noreferrer'; }
  return node;
}
function head(title,...actions) {
  const box = el('div','','panel-head');
  box.append(el('h2',title));
  if (actions.length) {
    const wrap = el('div','','cc-actions');
    wrap.append(...actions);
    box.append(wrap);
  }
  return box;
}
function select(label,options,current,onChange) {
  const node = el('select','','inline-select');
  node.setAttribute('aria-label',label);
  for (const [value,text] of options) {
    const option = el('option',text);
    option.value = value;
    node.append(option);
  }
  node.value = options.some(([value]) => value === current) ? current : options[0][0];
  node.addEventListener('change',() => onChange(node.value));
  return node;
}
function input(placeholder,value = '',type = 'text') {
  const node = el('input');
  node.type = type;
  node.placeholder = placeholder;
  node.value = value;
  node.setAttribute('aria-label',placeholder);
  return node;
}
function table(headers,rows,empty) {
  const wrap = el('div','','scroll');
  const grid = el('table');
  const thead = el('thead');
  const tr = el('tr');
  for (const name of headers) tr.append(el('th',name));
  thead.append(tr);
  const body = el('tbody');
  for (const row of rows) {
    const line = el('tr');
    for (const cell of row) {
      const td = el('td');
      td.append(typeof cell === 'string' ? document.createTextNode(cell) : cell);
      line.append(td);
    }
    body.append(line);
  }
  if (!rows.length) {
    const line = el('tr');
    const td = el('td',empty,'meta');
    td.colSpan = headers.length;
    line.append(td);
    body.append(line);
  }
  grid.append(thead,body);
  wrap.append(grid);
  return wrap;
}
function card(title,...children) {
  const box = el('div','','program-brief');
  box.append(el('h4',title),...children);
  return box;
}
const pill = (text,tone) => el('span',text,'pill ' + tone);
async function copy(text,node) {
  try {
    await navigator.clipboard.writeText(text);
    if (node) { const old = node.textContent; node.textContent = 'Copied ✓'; setTimeout(() => { node.textContent = old; },1500); }
  } catch {
    window.prompt?.('Copy this text:',text);
  }
}
const uid = () => (globalThis.crypto?.randomUUID?.() ?? String(Date.now() + Math.random()));

// ---------- time ----------
const deadlineTs = value => {
  if (!value) return Infinity;
  const parsed = Date.parse(/^\d{4}-\d{2}-\d{2}$/.test(value) ? value + 'T23:59:59+05:30' : value);
  return Number.isFinite(parsed) ? parsed : Infinity;
};
export function preciseCountdown(value,now = Date.now()) {
  const ts = deadlineTs(value);
  if (!Number.isFinite(ts)) return '';
  let diff = Math.floor((ts - now) / 1000);
  if (diff <= 0) return 'Deadline passed';
  const days = Math.floor(diff / 86400); diff %= 86400;
  const pad = n => String(n).padStart(2,'0');
  const hms = pad(Math.floor(diff / 3600)) + ':' + pad(Math.floor(diff % 3600 / 60)) + ':' + pad(diff % 60);
  return (days ? days + 'd ' : '') + hms + ' left';
}

// Known cities for turning device coordinates into a place name without any external service.
const cities = [
  ['Chennai',13.08,80.27],['Bengaluru',12.97,77.59],['Hyderabad',17.39,78.49],['Mumbai',19.08,72.88],['Delhi',28.61,77.21],
  ['Kolkata',22.57,88.36],['Pune',18.52,73.86],['Coimbatore',11.02,76.96],['Madurai',9.93,78.12],['Kochi',9.93,76.27],
  ['Singapore',1.35,103.82],['Dubai',25.2,55.27],['London',51.51,-0.13],['Paris',48.86,2.35],['Berlin',52.52,13.4],
  ['New York',40.71,-74.01],['San Francisco',37.77,-122.42],['Seattle',47.61,-122.33],['Toronto',43.65,-79.38],['Sydney',-33.87,151.21],['Tokyo',35.68,139.69]
];
function nearestCity(lat,lon) {
  let best = null;
  for (const [name,cLat,cLon] of cities) {
    const toRad = d => d * Math.PI / 180;
    const dLat = toRad(cLat - lat), dLon = toRad(cLon - lon);
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat)) * Math.cos(toRad(cLat)) * Math.sin(dLon / 2) ** 2;
    const km = 12742 * Math.asin(Math.sqrt(h));
    if (!best || km < best.km) best = {name,km};
  }
  return best && best.km < 120 ? best.name : null;
}

export function mountClock(host) {
  if (!host) return;
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  const time = el('strong','','clock-time');
  const date = el('span','','clock-date');
  const where = el('span','','clock-where');
  const detect = btn('📍',() => {
    if (!navigator.geolocation) { where.textContent = 'Location unavailable'; return; }
    where.textContent = 'Locating…';
    navigator.geolocation.getCurrentPosition(pos => {
      const {latitude,longitude} = pos.coords;
      state.place = {lat:+latitude.toFixed(3),lon:+longitude.toFixed(3),city:nearestCity(latitude,longitude),at:Date.now()};
      save();
      paintPlace();
    },() => { where.textContent = zone.replace(/_/g,' ') + ' · location blocked'; },{maximumAge:600000,timeout:10000});
  },'clock-locate');
  detect.title = 'Use this device’s location';
  detect.setAttribute('aria-label','Detect my location');
  const offset = () => {
    const parts = new Intl.DateTimeFormat('en-US',{timeZone:zone,timeZoneName:'shortOffset'}).formatToParts(new Date());
    return parts.find(p => p.type === 'timeZoneName')?.value ?? '';
  };
  const paintPlace = () => {
    const city = state.place?.city ?? zone.split('/').pop().replace(/_/g,' ');
    const coords = state.place ? ' (' + state.place.lat + ', ' + state.place.lon + ')' : '';
    where.textContent = city + coords + ' · ' + zone + ' ' + offset();
  };
  const tick = () => {
    const now = new Date();
    time.textContent = now.toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false});
    date.textContent = now.toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short',year:'numeric'});
  };
  host.replaceChildren(time,date,where,detect);
  host.setAttribute('aria-label','Current time and location');
  paintPlace();
  tick();
  setInterval(tick,1000);
}

// ---------- GitHub repo scan (live, in the browser, no key) ----------
let scanning = false;
let scanNote = '';
export function currentRepos() {
  return state.repoScan?.repos?.length ? state.repoScan.repos : repoSnapshot.repos;
}
export function currentRepoSource() {
  return state.repoScan?.repos?.length ? 'Live scan ' + new Date(state.repoScan.at).toLocaleString('en-IN') : 'Snapshot ' + new Date(repoSnapshot.generatedAt).toLocaleString('en-IN');
}
async function scanGitHub(onProgress) {
  if (scanning) return;
  scanning = true;
  try {
    // Snapshot repos were already read by the daily scan; only re-read READMEs of repos pushed since.
    const previous = new Map(currentRepos().map(repo => [repo.name,state.repoScan?.repos?.length ? repo : {...repo,readmeChecked:true}]));
    const listed = [];
    for (let page = 1; page <= 10; page++) {
      onProgress('Listing repositories… page ' + page);
      const res = await fetch('https://api.github.com/users/' + GITHUB_OWNER + '/repos?type=owner&sort=pushed&per_page=100&page=' + page);
      if (!res.ok) throw new Error(res.status === 403 ? 'GitHub rate limit reached (60 requests/hour without login). Try again later.' : 'GitHub returned ' + res.status);
      const batch = await res.json();
      if (!Array.isArray(batch)) break;
      listed.push(...batch);
      if (batch.length < 100) break;
    }
    const repos = [];
    const queue = listed.filter(repo => !repo.private);
    let done = 0;
    const worker = async () => {
      while (queue.length) {
        const repo = queue.shift();
        const old = previous.get(repo.name);
        let claims = old?.claims ?? [];
        let readme = old?.readme ?? '';
        let readmeChecked = Boolean(old?.readmeChecked && old.pushed === repo.pushed_at);
        if (!repo.fork && !readmeChecked) {
          // One request finds the README whatever its file name (README.md, readme.md, Readme.rst…).
          try {
            const res = await fetch('https://api.github.com/repos/' + GITHUB_OWNER + '/' + encodeURIComponent(repo.name) + '/readme',{headers:{Accept:'application/vnd.github.raw+json'}});
            if (res.ok) {
              const text = await res.text();
              claims = extractClaims(text);
              readme = text.replace(/\s+/g,' ').slice(0,600);
              readmeChecked = true;
            } else if (res.status === 404) readmeChecked = true; // repo has no README
          } catch { /* network hiccup: try again next scan */ }
        }
        repos.push({name:repo.name,description:repo.description ?? '',pushed:repo.pushed_at,fork:repo.fork,url:repo.html_url,claims,readme,readmeChecked});
        onProgress('Reading READMEs… ' + (++done) + ' / ' + listed.length);
      }
    };
    await Promise.all(Array.from({length:6},worker));
    repos.sort((x,y) => String(y.pushed).localeCompare(String(x.pushed)));
    state.repoScan = {at:Date.now(),repos};
    save();
    scanNote = 'Scanned ' + repos.length + ' public repositories.';
  } catch (error) {
    scanNote = error.message;
  } finally {
    scanning = false;
  }
}

// ---------- shared model ----------
function hackMap(ctx) {
  return mapReposToHackathons(currentRepos(),ctx.events(),Date.now());
}
const regStatuses = [['unknown','Registration ?'],['registered','Registered'],['not-registered','Not registered'],['submitted','Submitted'],['skipping','Skipping']];
const shortName = title => title.split('·')[0].replace(/[’']/g,'').replace(/\d{4}/g,'').trim();
function gmailSearch(email,query) {
  return 'https://mail.google.com/mail/u/?authuser=' + encodeURIComponent(email) + '#search/' + encodeURIComponent(query);
}
const hackQuery = title => '"' + shortName(title) + '"';
const SEARCHES = [
  ['Hackathon platforms','from:(unstop.com OR devpost.com OR devfolio.co OR hackerearth.com OR reskilll.com OR hackculture.io OR lablab.ai OR apartresearch.com OR kaggle.com OR mlh.io) newer_than:60d'],
  ['College competitions','from:(citchennai.net) (hackathon OR techathon OR competition OR cup) newer_than:30d'],
  ['Bug bounty','from:(hackerone.com OR bugcrowd.com OR intigriti.com OR yeswehack.com OR immunefi.com OR cantina.xyz OR sherlock.xyz OR code4rena.com OR codehawks.com)'],
  ['Research','(arxiv OR openreview OR easychair OR "call for papers" OR "camera-ready" OR orcid) newer_than:90d'],
  ['AI subscriptions','(openai OR anthropic OR "google one" OR cursor OR grok OR "github copilot") (receipt OR invoice OR subscription)']
];

function readBinnedIds() {
  try {
    const raw = JSON.parse(localStorage.getItem('dayboard-opportunities-local-v1') ?? '{}');
    return new Set(Array.isArray(raw.binIds) ? raw.binIds : []);
  } catch { return new Set(); }
}

function preserveScroll(fn) {
  const x = typeof window !== 'undefined' ? window.scrollX || 0 : 0;
  const y = typeof window !== 'undefined' ? window.scrollY || 0 : 0;
  fn();
  if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
    window.scrollTo(x,y);
  }
}

// Builds the proactive queue the agent tab, notifications and the AI hand-off all share.
export function buildBrief(ctx,now = Date.now()) {
  const map = hackMap(ctx);
  const binned = readBinnedIds();
  const items = [];
  const day = 86400000;
  for (const row of map.rows) {
    if (!row.open || binned.has('hack:' + row.id)) continue;
    const reg = state.registrations[row.id]?.status ?? 'unknown';
    if (reg === 'skipping' || reg === 'submitted') continue;
    const left = row.ts - now;
    const urgency = left < 2 * day ? 3 : left < 7 * day ? 2 : 1;
    if (row.state === 'not-started') {
      items.push({id:'start:' + row.id,priority:urgency + 1,title:'Start a repo for ' + row.title,detail:'No repository mentions this hackathon yet.',deadline:row.deadline,href:newRepoUrl(row),hrefLabel:'Create repo'});
    } else {
      const last = Math.max(...row.repos.map(repo => Date.parse(repo.pushed) || 0));
      if (now - last > 3 * day) items.push({id:'stale:' + row.id,priority:urgency,title:'Push progress to ' + row.repos[0].name,detail:'Last push ' + Math.round((now - last) / day) + ' days ago for ' + row.title + '.',deadline:row.deadline,href:row.repos[0].url,hrefLabel:'Open repo'});
    }
    if (reg === 'unknown' || reg === 'not-registered') {
      items.push({id:'reg:' + row.id,priority:urgency,title:(reg === 'unknown' ? 'Confirm registration: ' : 'Register for ') + row.title,detail:reg === 'unknown' ? 'Search your inboxes in Accounts, then set the status.' : 'Register on ' + row.platform + '.',deadline:row.deadline,href:row.source,hrefLabel:'Official page'});
    }
  }
  for (const post of state.posts) {
    const pending = Object.entries(post.platforms ?? {}).filter(([,info]) => !info.posted).map(([name]) => name);
    if (pending.length) items.push({id:'post:' + post.id,priority:1,title:'Post on ' + pending.join(', '),detail:post.text.slice(0,90),deadline:null,href:'#social',hrefLabel:'Open composer'});
  }
  for (const paper of state.papers) {
    if (paper.status === 'published' || !paper.deadline) continue;
    const left = deadlineTs(paper.deadline) - now;
    if (left > 0 && left < 21 * day) items.push({id:'paper:' + paper.id,priority:left < 3 * day ? 3 : 2,title:'Paper: ' + paper.title,detail:(paper.venue || 'Venue?') + ' · ' + paper.status,deadline:paper.deadline,href:'#research',hrefLabel:'Open research'});
  }
  items.sort((x,y) => y.priority - x.priority || deadlineTs(x.deadline) - deadlineTs(y.deadline));
  return {items,map};
}

export function briefMarkdown(ctx) {
  const {items,map} = buildBrief(ctx);
  const lines = [
    '# Dayboard brief for ' + GITHUB_OWNER + ' — ' + new Date().toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'short'}),
    '',
    'You are my proactive assistant. Use the accounts, subscriptions and tools I already have. Pick the top item, tell me the very next concrete step, and do the parts you can do yourself (code, README, posts, emails as drafts). Public data: ' + SITE + '/agent.json',
    '',
    '## Action queue (most urgent first)',
    ...items.slice(0,15).map((item,i) => (i + 1) + '. ' + item.title + (item.deadline ? ' — due ' + item.deadline + ' (' + preciseCountdown(item.deadline) + ')' : '') + ' — ' + item.detail),
    '',
    '## Hackathons with no repo yet',
    ...map.rows.filter(r => r.state === 'not-started').map(r => '- ' + r.title + ' (' + r.platform + ') due ' + r.deadline + ' · ' + r.source),
    '',
    '## Hackathons in progress',
    ...map.rows.filter(r => r.state === 'started' && r.open).map(r => '- ' + r.title + ': ' + r.repos.map(x => x.url).join(', ') + ' · registration: ' + (state.registrations[r.id]?.status ?? 'unknown')),
    '',
    '## Profiles',
    ...profiles.map(p => '- ' + p.platform + ': ' + p.url),
    ...Object.entries(state.platforms).filter(([,v]) => v.handle).map(([name,v]) => '- ' + name + ': ' + v.handle),
    ...state.bountyAccounts.map(acc => '- ' + acc.platform + ' (bug bounty): ' + (acc.url || acc.handle))
  ];
  return lines.join('\n');
}

// ---------- notifications (only while a Dayboard tab is open) ----------
let notifyTimer = null;
function checkNotifications(ctx) {
  if (!state.notify || typeof Notification === 'undefined' || Notification.permission !== 'granted') return;
  const now = Date.now();
  for (const item of buildBrief(ctx,now).items) {
    const ts = deadlineTs(item.deadline);
    if (!Number.isFinite(ts)) continue;
    for (const [label,window] of [['24 hours',86400000],['3 hours',10800000],['1 hour',3600000]]) {
      const mark = item.id + '@' + label;
      if (ts - now <= window && ts > now && !state.notified[mark]) {
        state.notified[mark] = now;
        save();
        new Notification('Dayboard · under ' + label,{body:item.title,tag:mark});
        break;
      }
    }
  }
}
export function startAgent(ctx) {
  if (notifyTimer) return;
  notifyTimer = setInterval(() => checkNotifications(ctx),60000);
  checkNotifications(ctx);
  const stale = !state.repoScan || Date.now() - state.repoScan.at > 6 * 3600000;
  if (stale && globalThis.navigator?.onLine === true && typeof location !== 'undefined' && /^https?:$/.test(location.protocol ?? '')) {
    scanGitHub(() => {});
  }
}

function readMapPersonalTasks() {
  try {
    const raw = JSON.parse(localStorage.getItem('dayboard-opportunity-map-v1') || '{}');
    const tasks = Array.isArray(raw.tasks) ? raw.tasks : [];
    const refs = raw.refs && typeof raw.refs === 'object' ? raw.refs : {};
    const edges = [];
    for (const [fromId, list] of Object.entries(refs)) {
      if (!Array.isArray(list)) continue;
      for (const r of list) {
        if (r?.kind === 'after' && r?.target) edges.push({from:r.target,to:fromId});
      }
    }
    return {
      tasks:tasks.filter(t => t && t.id && !t.done).map(t => ({
        id:'map:' + t.id,
        rawId:t.id,
        title:t.title || 'Untitled map task',
        deadline:t.due || null,
        effortHours:2,
        priority:3,
        verified:Boolean(t.due),
        href:'#map',
        hrefLabel:'Node map',
        source:'map'
      })),
      edges
    };
  } catch { return {tasks:[],edges:[]}; }
}

export function buildSchedulePlan(ctx,now = Date.now()) {
  const {items} = buildBrief(ctx,now);
  const scanAt = state.repoScan?.at || Date.parse(repoSnapshot.generatedAt) || now;
  const briefTasks = items.map(it => {
    const effortHours = it.id.startsWith('start:') ? 6
      : it.id.startsWith('stale:') ? 3
      : it.id.startsWith('paper:') ? 5
      : 0.5;
    return {
      id:it.id,
      title:it.title,
      deadline:it.deadline || null,
      effortHours,
      priority:Math.min(5,it.priority + 1),
      verified:it.id.startsWith('paper:') ? true : undefined,
      lastCheckedAt:it.id.startsWith('start:') || it.id.startsWith('stale:') ? scanAt : null,
      href:it.href,
      hrefLabel:it.hrefLabel,
      source:'brief'
    };
  });

  const personalTasks = (state.customTasks || []).filter(t => !t.done).map(t => ({
    id:t.id,
    title:t.title,
    deadline:t.deadline || null,
    effortHours:Number(t.effortHours) || 2,
    priority:Number(t.priority) || 3,
    verified:Boolean(t.deadline),
    href:'#agent',
    hrefLabel:'Personal',
    source:'personal'
  }));

  const edges = [];
  for (const t of state.customTasks || []) {
    if (!t.done && t.prereqId) edges.push({from:t.prereqId,to:t.id});
  }
  const mapData = readMapPersonalTasks();
  for (const e of mapData.edges) edges.push({from:'map:' + e.from,to:'map:' + e.to});

  const allItems = [...personalTasks,...briefTasks,...mapData.tasks];
  return solveOptimalSchedule(allItems,{
    now,
    hoursPerDay:state.hoursPerDay || 4,
    horizonDays:14,
    edges
  });
}

// ---------- views ----------
export function showAgent(panel,ctx) {
  const {items} = buildBrief(ctx);
  const plan = buildSchedulePlan(ctx);
  const notifyBtn = btn(state.notify ? '🔔 Reminders on' : '🔕 Turn on reminders',async () => {
    if (typeof Notification === 'undefined') { status.textContent = 'This browser does not support notifications.'; return; }
    if (!state.notify) {
      const permission = await Notification.requestPermission();
      state.notify = permission === 'granted';
      status.textContent = state.notify ? 'Reminders on: 24 h, 3 h and 1 h before each deadline while a Dayboard tab is open.' : 'Notifications were blocked in the browser.';
    } else state.notify = false;
    save();
    notifyBtn.textContent = state.notify ? '🔔 Reminders on' : '🔕 Turn on reminders';
  });
  const status = el('p','','meta');

  // Personal task & capacity-aware execution planner
  const capacitySel = select('Daily focus budget',[['2','2h / day'],['3','3h / day'],['4','4h / day'],['6','6h / day'],['8','8h / day'],['10','10h / day'],['12','12h / day']],String(state.hoursPerDay || 4),value => {
    state.hoursPerDay = Number(value) || 4;
    save();
    preserveScroll(() => { panel.replaceChildren(); showAgent(panel,ctx); });
  });

  const taskForm = el('form','','cc-inline');
  const tTitle = input('Add personal task or tracking item…');
  tTitle.required = true;
  const tEffort = input('Hours','2','number');
  tEffort.min = '0.25'; tEffort.max = '80'; tEffort.step = '0.25';
  tEffort.style.maxWidth = '92px';
  const tDue = input('Deadline','','date');
  tDue.style.maxWidth = '155px';
  const tPri = select('Priority',[['5','P5 · Critical'],['4','P4 · High'],['3','P3 · Normal'],['2','P2 · Low'],['1','P1 · Optional']],'3',() => {});
  const prereqOpts = [['','No prerequisite'],...plan.scheduled.concat(plan.deferred).slice(0,25).map(x => [x.id,'After: ' + x.title.slice(0,36)])];
  const tPrereq = select('Prerequisite',prereqOpts,'',() => {});
  const tAdd = el('button','+ Add task','primary');
  tAdd.type = 'submit';
  taskForm.append(tTitle,tEffort,tDue,tPri,tPrereq,tAdd);
  taskForm.addEventListener('submit',event => {
    event.preventDefault();
    const title = tTitle.value.trim();
    if (!title) return;
    state.customTasks.push({
      id:'task:' + uid(),
      title,
      effortHours:Math.max(0.25,Number(tEffort.value) || 2),
      deadline:tDue.value || '',
      priority:Number(tPri.value) || 3,
      prereqId:tPrereq.value || '',
      done:false,
      createdAt:Date.now()
    });
    save();
    preserveScroll(() => { panel.replaceChildren(); showAgent(panel,ctx); });
  });

  const diag = el('div','','cc-diag');
  const s = plan.summary;
  diag.append(
    el('span',`On-time: ${s.onTimeCount} / ${s.totalTasks}`,'cc-pill ok'),
    el('span',`Scheduled: ${s.scheduledHours}h / ${s.horizonFocusHours}h capacity`,'cc-pill'),
    el('span',`Critical (<2h slack): ${s.criticalCount}`,'cc-pill' + (s.criticalCount ? ' warn' : '')),
    el('span',`Deferred: ${s.deferredCount}`,'cc-pill' + (s.deferredCount ? ' bad' : '')),
    el('span',`Solver: ${plan.method}`,'cc-pill')
  );

  const cycleWarn = plan.cycles.length
    ? el('p','Dependency cycle detected (' + plan.cycles.map(c => c.join(' → ')).join('; ') + '). Break the loop to restore strict topological order.','cc-deploy-status err')
    : null;

  const planRows = plan.scheduled.slice(0,25).map((item,idx) => {
    const cert = el('span',item.certainty,'cc-cert ' + item.certainty.toLowerCase());
    const slackText = Number.isFinite(item.slackHours) ? (item.slackHours >= 0 ? '+' + item.slackHours + 'h' : item.slackHours + 'h') : 'Open';
    const stat = el('span',item.status.replace('_',' '),'cc-stat ' + item.status.toLowerCase());
    const acts = el('div','','cc-buttons');
    if (item.source === 'personal') {
      acts.append(btn('Done',() => {
        const found = state.customTasks.find(t => t.id === item.id);
        if (found) found.done = true;
        save();
        preserveScroll(() => { panel.replaceChildren(); showAgent(panel,ctx); });
      }));
      acts.append(btn('Remove',() => {
        state.customTasks = state.customTasks.filter(t => t.id !== item.id);
        save();
        preserveScroll(() => { panel.replaceChildren(); showAgent(panel,ctx); });
      },'danger-quiet'));
    } else if (item.href) {
      acts.append(a(item.hrefLabel || 'Open',item.href));
    }
    const titleNode = el('div');
    titleNode.append(el('strong',item.title));
    if (item.unlocks > 0) titleNode.append(el('span',`Unblocks ${item.unlocks} downstream`,'meta'));
    return [
      String(idx + 1),
      titleNode,
      cert,
      item.effortHours + 'h',
      item.startHour + '–' + item.finishHour + 'h',
      slackText,
      stat,
      acts
    ];
  });

  const deferredNodes = [];
  if (plan.deferred.length) {
    const defList = el('ul','','cc-defer-list');
    for (const d of plan.deferred.slice(0,8)) {
      const li = el('li');
      li.append(el('strong',d.title + ` (${d.effortHours}h)`),el('span',` · ${d.status} · ${d.certainty}`,'meta'));
      if (d.source === 'personal') {
        li.append(' ',btn('Remove',() => {
          state.customTasks = state.customTasks.filter(t => t.id !== d.id);
          save();
          preserveScroll(() => { panel.replaceChildren(); showAgent(panel,ctx); });
        },'danger-quiet'));
      }
      defList.append(li);
    }
    deferredNodes.push(el('h4','Deferred to protect higher-value deadlines'),defList);
  }

  const plannerCard = card('Optimal execution plan (capacity & dependency aware)',
    el('p','Combines your personal tasks, Node Map dependencies, and hackathon/paper deadlines using Tarjan cycle detection, certainty scoring, and Branch-and-Bound capacity optimization.','meta'),
    capacitySel,
    diag,
    ...(cycleWarn ? [cycleWarn] : []),
    taskForm,
    table(['#','Task','Certainty','Effort','Window','Slack','Status','Action'],planRows,'No pending tasks — add one above.'),
    ...deferredNodes
  );

  const list = el('ol','','cc-queue');
  for (const item of items.slice(0,25)) {
    const li = el('li','','cc-item p' + item.priority);
    const text = el('div');
    text.append(el('strong',item.title),el('span',item.detail,'meta'));
    const side = el('div','','cc-side');
    if (item.deadline) {
      const count = el('span',preciseCountdown(item.deadline),'cc-count');
      count.dataset.deadline = item.deadline;
      side.append(count);
    }
    side.append(a(item.hrefLabel,item.href));
    li.append(text,side);
    list.append(li);
  }
  if (!items.length) list.append(el('li','Nothing pending. Add hackathons or posts and the queue fills itself.','meta'));

  const brief = briefMarkdown(ctx);
  const q = encodeURIComponent(brief.slice(0,6000));
  const handoff = el('div','','cc-buttons');
  const copyBtn = btn('Copy brief',() => copy(brief,copyBtn),'primary');
  handoff.append(
    copyBtn,
    a('ChatGPT / Codex','https://chatgpt.com/?q=' + q),
    a('Claude','https://claude.ai/new?q=' + q),
    a('Grok','https://grok.com/?q=' + q),
    a('Perplexity','https://www.perplexity.ai/search?q=' + q),
    a('Gemini (paste)','https://gemini.google.com/app')
  );
  const agentUrl = SITE + '/agent.json';
  const linkRow = el('div','','cc-buttons');
  const copyLink = btn('Copy agent link',() => copy(agentUrl,copyLink));
  linkRow.append(a('agent.json',agentUrl),a('llms.txt',SITE + '/llms.txt'),copyLink,
    btn('Export private state',() => {
      const blob = new Blob([JSON.stringify({exportedAt:new Date().toISOString(),...state,repoScan:undefined},null,2)],{type:'application/json'});
      const link = el('a');
      link.href = URL.createObjectURL(blob);
      link.download = 'dayboard-private-state.json';
      link.click();
    }));

  panel.append(
    head('Proactive agent',notifyBtn),
    el('p','Your queue, rebuilt every time you open Dayboard from your repos, deadlines, registrations, posts and papers. Countdowns tick every second.'),
    status,
    plannerCard,
    el('h3','Raw urgency queue'),
    list,
    card('Hand it to the AI you already pay for',
      el('p','One click sends this brief to ChatGPT/Codex, Claude, Grok or Perplexity in your logged-in browser. No API keys. For Cursor, Antigravity, Copilot or Codex CLI, open this repo: AGENTS.md tells them how to act.','meta'),
      handoff),
    card('One link for every agent',
      el('p','Any agent can read your public state at the link below (profiles, hackathons, which have repos, what is not started). It is refreshed daily by GitHub Actions. Mail, account emails and registrations are never put there; export them only when you choose.','meta'),
      linkRow)
  );
}

export function showRepos(panel,ctx) {
  const progress = el('p',scanning ? 'Scanning…' : scanNote,'meta');
  const scanBtn = btn('↻ Scan GitHub now',async () => {
    scanBtn.disabled = true;
    await scanGitHub(text => { progress.textContent = text; });
    panel.replaceChildren();
    showRepos(panel,ctx);
  },'primary');
  const map = hackMap(ctx);
  const counts = {started:0,'not-started':0,missed:0};
  for (const row of map.rows) counts[row.state]++;
  const regSelect = row => select('Registration for ' + row.title,regStatuses,state.registrations[row.id]?.status ?? 'unknown',value => {
    state.registrations[row.id] = {...(state.registrations[row.id] ?? {}),status:value,at:Date.now()};
    save();
  });
  const rows = map.rows.map(row => {
    const repos = el('div','','cc-repos');
    if (row.repos.length) for (const repo of row.repos) {
      const line = el('div');
      line.append(a(repo.name,repo.url),el('span',' · ' + repo.evidence + ' · pushed ' + String(repo.pushed ?? '').slice(0,10),'meta'));
      repos.append(line);
    }
    else if (row.open) {
      const starter = btn('Copy README starter',() => copy(readmeStarter(row),starter));
      repos.append(a('＋ Create repo',newRepoUrl(row)),starter);
    } else repos.append(el('span','No repo · deadline passed','meta'));
    const deadline = el('span',row.deadline ? preciseCountdown(row.deadline) || '—' : 'Verify date','cc-count');
    if (row.deadline) deadline.dataset.deadline = row.deadline;
    const title = el('div');
    title.append(a(row.title,row.source),el('span',row.platform,'meta'));
    return [title,pill(row.state === 'started' ? 'Started' : row.state === 'not-started' ? 'Not started' : 'Missed',row.state === 'started' ? 'done' : row.state === 'not-started' ? 'urgent' : 'closed'),deadline,regSelect(row),repos];
  });
  const untracked = map.untracked.map(repo => [a(repo.name,repo.url),repo.guess,String(repo.pushed ?? '').slice(0,10)]);
  panel.append(
    head('Repos ↔ hackathons',scanBtn),
    el('p','Every public repo under github.com/' + GITHUB_OWNER + ' is matched to a hackathon from its name, description and the “Built for …” line in its README. ' + currentRepoSource() + '.'),
    progress,
    el('p',counts.started + ' started · ' + counts['not-started'] + ' not started · ' + counts.missed + ' missed · ' + map.untracked.length + ' hackathon repos not tracked yet · ' + map.forks.length + ' open-source forks','cc-summary'),
    table(['Hackathon','Project','Countdown','Registration','Repositories'],rows,'No hackathons tracked.'),
    el('h3','Hackathon repos not in the tracker yet'),
    el('p','These repos look like hackathon entries (name or README) but the hackathon is not in Dayboard. Add the ones that are still open from the Hackathons tab.','meta'),
    table(['Repository','Built for (from README or name)','Last push'],untracked,'None found.'),
    el('h3','Make new repos map themselves'),
    el('p','Put this line near the top of every new README: “Built for **<hackathon name>**”. The scan, the daily GitHub Action and agent.json all read it.','meta')
  );
}

const platformCatalog = [
  ['Hackathons',['Devpost','Unstop','Devfolio','HackerEarth','HackCulture','Reskilll','lablab.ai','Apart Research','Kaggle','MLH']],
  ['Bug bounty',['HackerOne','Bugcrowd','Intigriti','YesWeHack','Immunefi','Cantina','Sherlock','Code4rena','CodeHawks','Google Bug Hunters','HackenProof']],
  ['Research',['Google Scholar','ORCID','arXiv','Semantic Scholar','OpenReview','ResearchGate']],
  ['Code',['GitHub','GitHub (opensourcerupesh)','GitLab','LeetCode','Codeforces','Hugging Face']],
  ['Social',['X (Twitter)','LinkedIn','Instagram','TikTok','YouTube','Reddit','Threads','Bluesky']],
  ['AI subscriptions',['ChatGPT / Codex','Claude','Gemini','Antigravity','Grok','Cursor','GitHub Copilot','Perplexity']]
];
const prefilled = {'GitHub':'github.com/' + GITHUB_OWNER,'GitHub (opensourcerupesh)':'https://github.com/opensourcerupesh','X (Twitter)':'@' + X_HANDLE,'YesWeHack':'https://yeswehack.com/hunters/victrvondoom','HackenProof':'https://hackenproof.com/hackers/victrvondoom'};
const prefilledEmails = {'GitHub (opensourcerupesh)':'opensourcerupesh@gmail.com'};

let googleToken = null;
async function loadGis() {
  if (globalThis.google?.accounts?.oauth2) return;
  await new Promise((resolve,reject) => {
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.onload = resolve;
    script.onerror = () => reject(new Error('Could not load Google sign-in.'));
    document.head.append(script);
  });
}
async function autoCheck(email,ctx,report) {
  await loadGis();
  const token = await new Promise((resolve,reject) => {
    const client = google.accounts.oauth2.initTokenClient({
      client_id:state.googleClientId,
      scope:'https://www.googleapis.com/auth/gmail.readonly',
      hint:email,
      callback:response => response.error ? reject(new Error(response.error)) : resolve(response.access_token)
    });
    client.requestAccessToken({prompt:googleToken ? '' : 'consent'});
  });
  googleToken = token;
  const open = hackMap(ctx).rows.filter(row => row.open);
  let found = 0;
  for (const row of open) {
    report('Checking ' + email + ' for ' + shortName(row.title) + '…');
    const q = hackQuery(row.title) + ' (registration OR registered OR confirmed OR welcome OR "thank you for")';
    const res = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages?maxResults=1&q=' + encodeURIComponent(q),{headers:{Authorization:'Bearer ' + token}});
    if (!res.ok) throw new Error('Gmail returned ' + res.status);
    const data = await res.json();
    if ((data.resultSizeEstimate ?? 0) > 0 || data.messages?.length) {
      found++;
      const prev = state.registrations[row.id] ?? {};
      state.registrations[row.id] = {...prev,status:prev.status && prev.status !== 'unknown' ? prev.status : 'registered',email,evidence:'Mail found in ' + email,at:Date.now()};
    }
  }
  save();
  report('Done: mail found for ' + found + ' of ' + open.length + ' open hackathons in ' + email + '. Statuses updated where they were unknown.');
}

export function showAccounts(panel,ctx) {
  const form = el('form','','cc-inline');
  const email = input('you@gmail.com or college mail','','email');
  const label = input('Label (personal, college, bounty…)');
  const add = el('button','Add account','primary');
  add.type = 'submit';
  form.append(email,label,add);
  form.addEventListener('submit',event => {
    event.preventDefault();
    const value = email.value.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || state.accounts.some(acc => acc.email === value)) return;
    state.accounts.push({id:uid(),email:value,label:label.value.trim() || (value.endsWith('@gmail.com') ? 'Gmail' : value.split('@')[1])});
    save();
    preserveScroll(() => { panel.replaceChildren(); showAccounts(panel,ctx); });
  });
  const report = el('p','','meta');
  const accountRows = state.accounts.map(acc => {
    const actions = el('div','','cc-buttons');
    actions.append(a('Inbox','https://mail.google.com/mail/u/?authuser=' + encodeURIComponent(acc.email)));
    for (const [name,query] of SEARCHES) actions.append(a(name,gmailSearch(acc.email,query)));
    if (state.googleClientId) actions.append(btn('Auto-check registrations',async () => {
      try { await autoCheck(acc.email,ctx,text => { report.textContent = text; }); }
      catch (error) { report.textContent = error.message; }
    },'primary'));
    actions.append(btn('Remove',() => {
      state.accounts = state.accounts.filter(item => item.id !== acc.id);
      save();
      preserveScroll(() => { panel.replaceChildren(); showAccounts(panel,ctx); });
    },'danger-quiet'));
    return [el('strong',acc.email),acc.label,actions];
  });

  const open = hackMap(ctx).rows.filter(row => row.open);
  const regRows = open.map(row => {
    const links = el('div','','cc-buttons');
    for (const acc of state.accounts) links.append(a(acc.label || acc.email,gmailSearch(acc.email,hackQuery(row.title))));
    if (!state.accounts.length) links.append(el('span','Add an account above','meta'));
    const reg = state.registrations[row.id] ?? {};
    const sel = select('Registration for ' + row.title,regStatuses,reg.status ?? 'unknown',value => {
      state.registrations[row.id] = {...reg,status:value,at:Date.now()};
      save();
    });
    const using = select('Registered with',[['','Which email?'],...state.accounts.map(acc => [acc.email,acc.email])],reg.email ?? '',value => {
      state.registrations[row.id] = {...(state.registrations[row.id] ?? {}),email:value};
      save();
    });
    const status = el('div');
    status.append(sel,using);
    if (reg.evidence) status.append(el('span',reg.evidence,'meta'));
    return [a(row.title,row.source),status,links];
  });

  const platformBlocks = platformCatalog.map(([group,names]) => {
    const rows = names.map(name => {
      const info = state.platforms[name] ?? {};
      const handle = input('Handle or profile URL',info.handle ?? prefilled[name] ?? '');
      handle.addEventListener('change',() => {
        state.platforms[name] = {...(state.platforms[name] ?? {}),handle:handle.value.trim()};
        save();
      });
      const mail = select('Email used for ' + name,[['','Email?'],...state.accounts.map(acc => [acc.email,acc.email])],info.email ?? prefilledEmails[name] ?? '',value => {
        state.platforms[name] = {...(state.platforms[name] ?? {}),email:value};
        save();
      });
      const on = select(name + ' status',[['none','Not joined'],['active','Active'],['paused','Paused']],info.status ?? (prefilled[name] ? 'active' : 'none'),value => {
        state.platforms[name] = {...(state.platforms[name] ?? {}),status:value};
        save();
      });
      const value = (state.platforms[name]?.handle ?? prefilled[name] ?? '');
      const url = /^https?:\/\//.test(value) ? value : /^[\w.-]+\.[a-z]{2,}\//i.test(value) ? 'https://' + value : '';
      return [url ? a(name,url) : el('span',name),handle,mail,on];
    });
    const box = el('details','','cc-group');
    box.open = group === 'Hackathons' || group === 'Bug bounty';
    box.append(el('summary',group),table(['Platform','Handle / profile','Email','Status'],rows,''));
    return box;
  });

  const clientId = input('Google OAuth client ID (optional)',state.googleClientId);
  clientId.addEventListener('change',() => {
    state.googleClientId = clientId.value.trim();
    save();
    preserveScroll(() => { panel.replaceChildren(); showAccounts(panel,ctx); });
  });

  const vaultCard = el('div','','cc-vault-card');
  const vaultRow = el('div','','cc-vault-row');
  const vaultInfo = el('div');
  vaultInfo.append(
    el('strong','🔒 Private Mail ID list (locked)'),
    el('p','Keep your personal mail ID list behind a lock key, encrypted with AES-GCM (PBKDF2-SHA256). Unlocks only in your browser when you enter the key.','meta')
  );
  const vaultLink = el('a','Open locked Mail ID list →','cc-vault-link');
  vaultLink.href = './vault.html#mail';
  vaultLink.target = '_blank';
  vaultLink.rel = 'noopener';
  vaultRow.append(vaultInfo,vaultLink);
  vaultCard.append(vaultRow);

  const githubTableRows = githubAccountCatalog.map(([addr,username],idx) => {
    const acts = el('div','','cc-buttons');
    acts.append(
      a('Inbox ↗','https://mail.google.com/mail/u/?authuser=' + encodeURIComponent(addr)),
      a('GitHub ↗','https://github.com/' + username)
    );
    return [String(idx + 1),el('strong',addr),username,acts];
  });

  panel.append(
    head('Accounts & Google'),
    vaultCard,
    el('h3','Complete GitHub Account Table (18)'),
    el('p','All 18 GitHub usernames paired with their tracking email IDs, with direct Inbox and GitHub profile links.','meta'),
    table(['S.No.','Email ID','GitHub Username','Links'],githubTableRows,''),
    el('p','Add every Gmail and college address you use. Each one gets one-click inbox searches that open in your already signed-in Google session, with nothing to set up. Mark what you find and the agent queue updates.'),
    form,
    report,
    table(['Email','Label','Search this inbox'],accountRows,'No accounts yet. Add your Gmail and college addresses.'),
    el('h3','Am I registered? (open hackathons)'),
    table(['Hackathon','Status','Search each inbox'],regRows,'No open hackathons.'),
    el('h3','Platforms, bug bounty, research, socials and AI subscriptions'),
    el('p','Note which email each account uses, so you know which inbox to check. Only you see this; it stays in this browser.','meta'),
    ...platformBlocks,
    el('h3','Optional: automatic Gmail checks'),
    el('p','The search links above need no setup. To have Dayboard read Gmail and mark registrations for you, paste an OAuth client ID once (Google Cloud Console → Credentials → OAuth client ID → Web application, origin ' + SITE + '). It asks each account for read-only access, the token stays in this tab only, and nothing is stored on a server.','meta'),
    clientId,
    createDeployCard()
  );
}

const networks = [
  ['x','X',text => 'https://x.com/intent/post?text=' + encodeURIComponent(text),280],
  ['linkedin','LinkedIn',text => 'https://www.linkedin.com/feed/?shareActive=true&text=' + encodeURIComponent(text),3000],
  ['threads','Threads',text => 'https://www.threads.net/intent/post?text=' + encodeURIComponent(text),500],
  ['bluesky','Bluesky',text => 'https://bsky.app/intent/compose?text=' + encodeURIComponent(text),300],
  ['reddit','Reddit',text => 'https://www.reddit.com/submit?title=' + encodeURIComponent(text.slice(0,280)),300],
  ['instagram','Instagram',() => 'https://www.instagram.com/',2200],
  ['tiktok','TikTok',() => 'https://www.tiktok.com/upload',2200],
  ['youtube','YouTube',() => 'https://studio.youtube.com/',5000]
];
export function showSocial(panel,ctx) {
  const text = el('textarea','','cc-compose');
  text.rows = 6;
  text.placeholder = 'Write once, post everywhere…';
  text.setAttribute('aria-label','Post text');
  const counter = el('span','','meta');
  const updateCount = () => { counter.textContent = text.value.length + ' characters · X limit 280'; };
  text.addEventListener('input',updateCount);
  updateCount();
  const map = hackMap(ctx);
  const templates = el('div','','cc-buttons');
  const recent = map.rows.filter(row => row.state === 'started' && row.open).slice(0,4);
  for (const row of recent) templates.append(btn('Draft: ' + shortName(row.title),() => {
    text.value = 'Building ' + row.repos[0].name + ' for ' + row.title + '.\n\nRepo: ' + row.repos[0].url + '\n\n#hackathon #buildinpublic';
    updateCount();
  }));
  templates.append(btn('Draft: GSoC advice',() => {
    text.value = 'Advice from Doom: GSoC isn’t a PR race. Find projects you love, read the docs, connect with maintainers and start small. Quality over PR counts.\n\n#GSoC #opensource';
    updateCount();
  }));
  const save_ = btn('Save & track',() => {
    const value = text.value.trim();
    if (!value) return;
    state.posts.unshift({id:uid(),text:value,created:Date.now(),platforms:Object.fromEntries(networks.filter(([id]) => checks[id].checked).map(([id]) => [id,{posted:false,url:''}]))});
    save();
    panel.replaceChildren();
    showSocial(panel,ctx);
  },'primary');
  const checks = {};
  const pickers = el('div','','cc-buttons');
  for (const [id,name] of networks) {
    const box = el('label','','cc-check');
    const check = el('input');
    check.type = 'checkbox';
    check.checked = ['x','linkedin','instagram'].includes(id);
    checks[id] = check;
    box.append(check,document.createTextNode(' ' + name));
    pickers.append(box);
  }
  const postRows = state.posts.map(post => {
    const actions = el('div','','cc-buttons');
    for (const [id,info] of Object.entries(post.platforms ?? {})) {
      const net = networks.find(n => n[0] === id);
      if (!net) continue;
      const wrap = el('span','','cc-net' + (info.posted ? ' done' : ''));
      const open = a((info.posted ? '✓ ' : '') + net[1],net[2](post.text));
      open.addEventListener('click',() => { if (net[3] < post.text.length || ['instagram','tiktok','youtube'].includes(id)) copy(post.text); });
      const mark = btn(info.posted ? 'Undo' : 'Mark posted',() => {
        const url = info.posted ? '' : (window.prompt?.('Paste the post URL (optional) so you can verify it later:','') ?? '');
        post.platforms[id] = {posted:!info.posted,url:url || '',at:Date.now()};
        save();
        panel.replaceChildren();
        showSocial(panel,ctx);
      },'chip');
      wrap.append(open,mark);
      if (info.url) wrap.append(a('view',info.url));
      actions.append(wrap);
    }
    const remove = btn('Remove',() => { state.posts = state.posts.filter(p => p.id !== post.id); save(); panel.replaceChildren(); showSocial(panel,ctx); },'danger-quiet');
    return [el('span',post.text.slice(0,140) + (post.text.length > 140 ? '…' : '')),new Date(post.created).toLocaleDateString('en-IN'),actions,remove];
  });
  panel.append(
    head('Social posting',a('Check my X profile','https://x.com/' + X_HANDLE)),
    el('p','Write once, then open each network’s own composer with the text filled in, in the accounts you are already signed into. Instagram, TikTok and YouTube have no web share links, so the text is copied for you to paste. Mark each one posted, and unposted ones show up in the agent queue.'),
    templates,
    text,
    counter,
    pickers,
    save_,
    el('h3','Posts'),
    table(['Text','Created','Networks','—'],postRows,'Nothing saved yet.')
  );
}

export function showResearch(panel,ctx) {
  const form = el('form','','cc-inline');
  const title = input('Paper title');
  const venue = input('Venue / journal / arXiv');
  const deadline = input('Deadline','', 'date');
  const coauthors = input('Co-authors');
  const add = el('button','Add paper','primary');
  add.type = 'submit';
  form.append(title,venue,deadline,coauthors,add);
  form.addEventListener('submit',event => {
    event.preventDefault();
    if (!title.value.trim()) return;
    state.papers.push({id:uid(),title:title.value.trim(),venue:venue.value.trim(),deadline:deadline.value,coauthors:coauthors.value.trim(),status:'idea',url:''});
    save();
    panel.replaceChildren();
    showResearch(panel,ctx);
  });
  const statuses = [['idea','Idea'],['drafting','Drafting'],['submitted','Submitted'],['revision','Revision'],['accepted','Accepted'],['published','Published']];
  const rows = state.papers.map(paper => {
    const link = input('Draft / Overleaf / arXiv link',paper.url);
    link.addEventListener('change',() => { paper.url = link.value.trim(); save(); });
    const count = el('span',paper.deadline ? preciseCountdown(paper.deadline) : '—','cc-count');
    if (paper.deadline) count.dataset.deadline = paper.deadline;
    return [el('strong',paper.title),paper.venue || '—',paper.coauthors || '—',count,
      select('Status of ' + paper.title,statuses,paper.status,value => { paper.status = value; save(); }),link,
      btn('Remove',() => { state.papers = state.papers.filter(p => p.id !== paper.id); save(); panel.replaceChildren(); showResearch(panel,ctx); },'danger-quiet')];
  });
  const collabs = (ctx.collaborations ?? []).map(item => [a(item.paperTitle ?? item.title ?? 'Collaboration','#study'),[item.collaborator,item.country].filter(Boolean).join(' · ') || '—',item.venue ?? '—']);
  const profileLinks = el('div','','cc-buttons');
  for (const name of ['Google Scholar','ORCID','arXiv','Semantic Scholar','OpenReview','ResearchGate']) {
    const handle = state.platforms[name]?.handle;
    profileLinks.append(handle && /^https?:\/\//.test(handle) ? a(name,handle) : el('span',name + ': not linked','meta'));
  }
  panel.append(
    head('Research papers',a('Edit profiles in Accounts','#accounts')),
    el('p','Papers you are writing, where they are going and when they are due. Deadlines inside three weeks go to the agent queue.'),
    profileLinks,
    form,
    table(['Paper','Venue','Co-authors','Countdown','Status','Link',''],rows,'No papers yet.'),
    el('h3','Collaborations already in Dayboard'),
    table(['Paper','With','Venue'],collabs,'None.')
  );
}

// Live seconds on every countdown on screen.
export function tickCountdowns(root) {
  for (const node of root?.querySelectorAll?.('.cc-count') ?? []) {
    if (node.dataset?.deadline) node.textContent = preciseCountdown(node.dataset.deadline);
  }
}

// ---------- Bug bounty → My platforms (many accounts per platform) ----------
const bountyPlatformNames = ['YesWeHack','HackerOne','Bugcrowd','Intigriti','Immunefi','Cantina','Sherlock','Code4rena','CodeHawks','Google Bug Hunters','Synack','HackenProof','Open Bug Bounty','Huntr','Other'];
const bountyProfileUrl = (platform,handle) => {
  const h = encodeURIComponent(handle);
  return ({YesWeHack:'https://yeswehack.com/hunters/' + h,HackerOne:'https://hackerone.com/' + h,Bugcrowd:'https://bugcrowd.com/' + h,Intigriti:'https://app.intigriti.com/profile/' + h,Immunefi:'https://immunefi.com/profile/' + h,Code4rena:'https://code4rena.com/@' + h,HackenProof:'https://hackenproof.com/hackers/' + h})[platform] ?? '';
};
export function showBountyPlatforms(panel) {
  const box = el('section','','cc-bounty-platforms');
  box.id = 'my-platforms';
  const paint = () => {
    const form = el('form','','cc-inline');
    const platform = select('Platform',bountyPlatformNames.map(n => [n,n]),'YesWeHack',() => {});
    const handle = input('Username / handle');
    const url = input('Profile URL (optional, auto-filled)','','url');
    const mail = select('Email used',[['','Email used?'],...state.accounts.map(acc => [acc.email,acc.email])],'',() => {});
    const note = input('Note (team, KYC done, payout…)');
    const add = el('button','Add account','primary');
    add.type = 'submit';
    form.append(platform,handle,url,mail,note,add);
    form.addEventListener('submit',event => {
      event.preventDefault();
      const h = handle.value.trim();
      const u = url.value.trim() || bountyProfileUrl(platform.value,h);
      if (!h && !u) return;
      if (u && !/^https?:\/\//.test(u)) return;
      state.bountyAccounts.push({id:uid(),platform:platform.value,handle:h,url:u,email:mail.value,status:'active',note:note.value.trim()});
      save();
      paint();
    });
    const rows = state.bountyAccounts.map(acc => {
      const status = select('Status of ' + acc.platform + ' ' + acc.handle,[['active','Active'],['kyc','KYC pending'],['paused','Paused']],acc.status,value => { acc.status = value; save(); });
      const email = select('Email for ' + acc.platform,[['','—'],...state.accounts.map(x => [x.email,x.email])],acc.email,value => { acc.email = value; save(); });
      const actions = el('div','','cc-buttons');
      if (acc.url) actions.append(a('Open profile',acc.url));
      if (acc.email) actions.append(a('Mail',gmailSearch(acc.email,acc.platform)));
      actions.append(btn('Remove',() => { state.bountyAccounts = state.bountyAccounts.filter(x => x.id !== acc.id); if (bountySeeds.some(x => x.id === acc.id)) state.removedSeeds.push(acc.id); save(); paint(); },'danger-quiet'));
      return [el('strong',acc.platform),acc.handle || '—',email,status,acc.note || '—',actions];
    });
    const counts = {};
    for (const acc of state.bountyAccounts) counts[acc.platform] = (counts[acc.platform] ?? 0) + 1;
    box.replaceChildren(
      el('h3','My platforms'),
      el('p','Every bug bounty account you own, as many per platform as you like. Only public profile links: never put passwords here. Saved in this browser; emails come from the Accounts tab.','meta'),
      el('p',state.bountyAccounts.length + ' accounts · ' + Object.entries(counts).map(([k,v]) => k + ' ' + v).join(' · '),'cc-summary'),
      form,
      table(['Platform','Handle','Email','Status','Note',''],rows,'No accounts yet. Add your first one above.'),
      a('Manage linked emails in Accounts →','#accounts')
    );
  };
  paint();
  panel.append(box);
}

// ---------- Deploy & Redeploy controls (secrets stay in localStorage only) ----------
const DEPLOY_KEY = 'dayboard-deploy-v1';
const GH_PAGES_WORKFLOW_URL = 'https://github.com/vsrupeshkumar/dayboard/actions/workflows/pages.yml';
const GH_PAGES_DISPATCH_URL = 'https://api.github.com/repos/vsrupeshkumar/dayboard/actions/workflows/pages.yml/dispatches';
const GH_PAGES_SITE = 'https://vsrupeshkumar.github.io/dayboard/';

function loadDeploy() {
  try {
    const raw = JSON.parse(localStorage.getItem(DEPLOY_KEY) || '{}');
    return {
      vercelHook: typeof raw.vercelHook === 'string' ? raw.vercelHook : '',
      ghToken: typeof raw.ghToken === 'string' ? raw.ghToken : '',
      lastRun: typeof raw.lastRun === 'string' ? raw.lastRun : ''
    };
  } catch { return {vercelHook:'',ghToken:'',lastRun:''}; }
}
function saveDeploy(cfg) {
  try { localStorage.setItem(DEPLOY_KEY,JSON.stringify(cfg)); } catch { /* ignore */ }
}

function buildDeployBody() {
  const wrap = el('div','','redeploy-body');
  const cfg = loadDeploy();
  const status = el('p',cfg.lastRun ? 'Last triggered: ' + cfg.lastRun : 'Ready to redeploy.','cc-deploy-status');
  const setStatus = (text,kind = '') => {
    status.textContent = text;
    status.className = 'cc-deploy-status' + (kind ? ' ' + kind : '');
  };

  const links = el('div','','redeploy-links');
  links.append(
    a('Vercel live site ↗',SITE),
    a('GitHub Pages site ↗',GH_PAGES_SITE),
    a('GitHub Pages workflow ↗',GH_PAGES_WORKFLOW_URL)
  );

  const actions = el('div','','cc-actions');
  const triggerVercel = btn('Redeploy Vercel',async () => {
    const current = loadDeploy();
    if (!current.vercelHook) {
      setStatus('Paste your Vercel Deploy Hook URL below first (saved only in this browser).','err');
      return;
    }
    if (!/^https:\/\/api\.vercel\.com\/v1\/integrations\/deploy\//.test(current.vercelHook)) {
      setStatus('That does not look like a Vercel Deploy Hook URL.','err');
      return;
    }
    triggerVercel.disabled = true;
    setStatus('Triggering Vercel redeploy…');
    try {
      const res = await fetch(current.vercelHook,{method:'POST'});
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const stamp = new Date().toLocaleString() + ' (Vercel)';
      saveDeploy({...current,lastRun:stamp});
      setStatus('Vercel redeploy triggered at ' + stamp,'ok');
    } catch (err) {
      setStatus('Vercel redeploy failed: ' + err.message,'err');
    } finally { triggerVercel.disabled = false; }
  },'primary');

  const triggerPages = btn('Redeploy GitHub Pages',async () => {
    const current = loadDeploy();
    if (!current.ghToken) {
      setStatus('Opening GitHub Pages workflow — click “Run workflow” there, or save a fine-grained token (actions:write) below.','');
      if (typeof window !== 'undefined' && typeof window.open === 'function') {
        window.open(GH_PAGES_WORKFLOW_URL,'_blank','noopener,noreferrer');
      }
      return;
    }
    triggerPages.disabled = true;
    setStatus('Triggering GitHub Pages deploy workflow…');
    try {
      const res = await fetch(GH_PAGES_DISPATCH_URL,{
        method:'POST',
        headers:{
          'Accept':'application/vnd.github+json',
          'Authorization':'Bearer ' + current.ghToken,
          'Content-Type':'application/json'
        },
        body:JSON.stringify({ref:'main'})
      });
      if (!res.ok) throw new Error('GitHub returned HTTP ' + res.status);
      const stamp = new Date().toLocaleString() + ' (GitHub Pages)';
      saveDeploy({...current,lastRun:stamp});
      setStatus('GitHub Pages workflow dispatched at ' + stamp,'ok');
    } catch (err) {
      setStatus('GitHub Pages dispatch failed: ' + err.message,'err');
    } finally { triggerPages.disabled = false; }
  });

  actions.append(triggerVercel,triggerPages);

  const settings = el('details','','cc-group');
  settings.append(el('summary','Configure deploy hook / token (browser only)'));
  const hookLabel = el('label');
  hookLabel.append(el('span','Vercel Deploy Hook URL (optional)'));
  const hookInput = input('https://api.vercel.com/v1/integrations/deploy/...',cfg.vercelHook,'url');
  hookInput.addEventListener('change',() => {
    const next = {...loadDeploy(),vercelHook:hookInput.value.trim()};
    saveDeploy(next);
    setStatus(next.vercelHook ? 'Saved Vercel Deploy Hook URL in this browser.' : 'Cleared Vercel Deploy Hook URL.');
  });
  hookLabel.append(hookInput);

  const tokLabel = el('label');
  tokLabel.append(el('span','GitHub fine-grained token with actions:write (optional)'));
  const tokInput = input('github_pat_… (never committed)',cfg.ghToken,'password');
  tokInput.addEventListener('change',() => {
    const next = {...loadDeploy(),ghToken:tokInput.value.trim()};
    saveDeploy(next);
    setStatus(next.ghToken ? 'Saved GitHub token in this browser only.' : 'Cleared GitHub token.');
  });
  tokLabel.append(tokInput);

  settings.append(
    el('p','These values stay in this browser’s localStorage only and are never committed to GitHub or included in Export JSON.','meta'),
    hookLabel,
    tokLabel
  );

  wrap.append(
    el('p','Trigger a fresh deployment of Dayboard right from this page. Pushes to main already redeploy automatically.','meta'),
    links,
    actions,
    status,
    settings
  );
  return wrap;
}

function createDeployCard() {
  const card = el('div','','cc-deploy-card');
  card.append(el('h3','Deploy & Redeploy'),buildDeployBody());
  return card;
}

export function mountRedeploy(dialog,triggerBtn) {
  if (!dialog || !triggerBtn) return;
  const host = dialog.querySelector('#redeploy-content');
  const cancel = dialog.querySelector('#redeploy-cancel');
  triggerBtn.addEventListener('click',() => {
    if (host) host.replaceChildren(buildDeployBody());
    dialog.showModal();
  });
  if (cancel) cancel.addEventListener('click',() => dialog.close());
}


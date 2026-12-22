// Maps GitHub repositories to hackathons using the repo name, description and README.
// Pure functions only: used by the dashboard, the daily GitHub Action and the tests.

export const GITHUB_OWNER = 'victrvondoom';

// Extra names each tracked hackathon goes by in repo names and READMEs.
export const hackathonAliases = {
  neo4j:['relate by neo4j','neo4j hackathon','relate-by-neo4j','neo4js'],
  qnx:['qnx global','qnx buildathon','qnx hack','qnx-twig','qnx twig'],
  'silicon-valley':['silicon valley buildathon','silicon-valley-buildathon'],
  slay:['slay hacks','slayy hacks'],
  'agentic-web':['open agentic web','agentic web challenge','cognizant agenticweb'],
  twilio:['twilio voice ai','twilio hackathon','twilio'],
  hackout:['hackout'],
  adaptive:['adaptive intelligence challenge','adaptation challenge','adaptation-challenge'],
  aicd:['aicd global','ai community days'],
  climate:['climate tech incubator'],
  'foss-hack-2027':['foss hack 2027','fosshack 2027','fosshack','foss-hack-2027','foss hack','foss united'],
  'sbi-ideationx-3':['sbi life ideationx','sbi life ideationx 3.0','ideationx 3.0','ideationx','sbi-life-ideationx-3','sbi ideationx'],
  'next-mile-challenge':['the next mile challenge','next mile challenge','next-mile-challenge','fedex buildathon','iitm fedex','fedex smart center'],
  'hero-campus-11':['hero campus challenge','hero campus challenge season 11','hccs11','hero motocorp','hero e-track'],
  'csic-2':['csic 2.0','csic-2','cyber security innovation challenge','dsci csic','isea csic'],
  'hackastra-1':['hackastra','hackastra 1.0','hackastra1.0','hackastra-1','ellusion'],
  'bhasha-nirman':['bhasha nirman','bhasha-nirman','bhashini','updesco','bhasha nirman hackathon'],
  'bhashini-sangath':['sangath','senior citizen digital innovation','bhashini sangath','bhashini goa'],
  'bhashini-railway-safety':['safety innovation challenge','south coast railway','non-interlocked level crossing','railway safety bhashini'],
  'nest-3':['nest 3.0','nest-3','novartis nest','nest3'],
  'opencode-2026':['opencode','opencode 2026','opencode-2026','geekhaven opencode','iiita opencode'],
  'frontier-security-2027':['frontier security hackathon','frontier security hackathon 2027','december labs','frontier-security-hackathon'],
  'road-safety-2027':['road safety hackathon','road safety hackathon 2027','road-safety-hackathon-2027','road safety innovation challenge'],
  nightshift:['nightshift','night shift hackathon','wemakedevs night shift','night-shift-hackathon'],
  hackz:['hackz','hackz26'],
  zeai:['zeai','made in india hackathon'],
  shakti:['hack shaktidb','shaktidb','hack-shaktidb'],
  aadhaar:['aadhaar vc','id athon','idathon','id-aathar','id aathar'],
  pcbway:['pcbway'],
  cyberpeace:['cyberpeace'],
  'tn-police':['tn police hackathon','tamil nadu police hackathon'],
  contextcon:['contextcon','remember everything'],
  'ey-techathon':['ey techathon','techathon 7','ai for a billion voices'],
  'zoho-dev':['zoho developer hackathon','zoho hackathon','zoho developer community hackathon','zohotshot'],
  'forge-2027':['forge 2027','forge-2027','great lakes forge','sarvam ai forge'],
  'sarvam-year-end':['sarvam year-end','sarvam year end','sarvam-year-end','bulbul v4 pro','sarvam hackathon'],
  'greenscape-geoai':['greenscape','dsn geoai','geoai vegetation','dsn-geoai-challenge','data science nigeria geoai'],
  'callin-io-jan-2027':['callin','callin.io','callin hackathon','callin-io','callin agents'],
  'mdc-speaking-fast-slow':['speaking fast and slow','mozilla data collective','mdc speech','speaking-fast-and-slow'],
  'frontieror-2027':['frontieror','frontieror challenge','agentic operations research','frontieror-2027'],
  'clickhouse-goodwork-2027':['data for good work','clickhouse hackathon','goodwork hackathon','clickhouse aws langfuse','globalhackathon clickhouse'],
  'retro-open-s1':['retro open','the retro open','retrotrading','retro season 1','retro-open'],
  'future-agi-hacks':['future agi','future agi hacks','geek room future agi','future-agi-hacks'],
  'graft-hacks':['graft hacks','graftcode','geek room graft','graft-hacks'],
  'mathworks-gsc-2026':['mathworks','global student challenge','globalstudentchallenge2026','matlab simulink challenge','mathworks-gsc-2026']
};

export const normalizeText = value => String(value ?? '')
  .normalize('NFKC')
  .toLowerCase()
  .replace(/[’'`]/g,'')
  .replace(/[^\p{L}\p{N}]+/gu,' ')
  .trim();

const claimPatterns = [
  /built\s+(?:for|during)\s+(?:the\s+)?\**\[?((?:[^*\]\n.(]|\.(?=\d)){4,90})/i,
  /(?:submitted|submission)\s+(?:to|for)\s+(?:the\s+)?\**\[?((?:[^*\]\n.(]|\.(?=\d)){4,90})/i,
  /hackathon\s*:\**\s*\[?((?:[^*\]\n(]){4,90})/i,
  /written\s+during\s+\**((?:[^*\n.(]|\.(?=\d)){4,90})/i,
  /official\s+submission\**\s*:?\s*(?:built\s+for\s+)?(?:the\s+)?\**((?:[^*\n.(]|\.(?=\d)){4,90})/i
];

// Pulls the phrases a README uses to say which hackathon it was built for.
export function extractClaims(text = '') {
  const found = [];
  for (const line of String(text).split(/\r?\n/).slice(0,400)) {
    for (const pattern of claimPatterns) {
      const match = line.match(pattern);
      if (!match) continue;
      const claim = match[1].replace(/[*_`#>]/g,'').replace(/\s+/g,' ').trim().replace(/[,:;\-–—]+$/,'').trim();
      if (claim.length >= 4 && !found.some(item => item.toLowerCase() === claim.toLowerCase())) found.push(claim);
    }
    if (found.length >= 4) break;
  }
  return found;
}

function aliasesFor(event) {
  return [event.title.split('·')[0], ...(hackathonAliases[event.id] ?? [])]
    .map(normalizeText)
    .filter(alias => alias.length >= 4);
}

const containsPhrase = (haystack, phrase) => (' ' + haystack + ' ').includes(' ' + phrase + ' ');

// Returns the best matching hackathon id for a repo, plus how strong the evidence is.
export function matchRepo(repo, catalog) {
  const nameText = normalizeText(repo.name.replace(/[-_]+/g,' '));
  const readmeText = normalizeText([repo.description, ...(repo.claims ?? []), repo.readme ?? ''].join(' '));
  let best = null;
  for (const event of catalog) {
    for (const alias of aliasesFor(event)) {
      let score = 0;
      let source = '';
      if (containsPhrase(nameText, alias)) { score = 3; source = 'repo name'; }
      else if ((repo.claims ?? []).some(claim => containsPhrase(normalizeText(claim), alias))) { score = 3; source = 'README “built for” line'; }
      else if (containsPhrase(readmeText, alias)) { score = alias.split(' ').length >= 2 ? 2 : 1; source = 'README / description'; }
      if (score && (!best || score > best.score)) best = {id:event.id, score, source, alias};
    }
  }
  return best;
}

const toTime = value => {
  if (!value) return Infinity;
  const parsed = Date.parse(/^\d{4}-\d{2}-\d{2}$/.test(value) ? value + 'T23:59:59+05:30' : value);
  return Number.isFinite(parsed) ? parsed : Infinity;
};

// Builds the full picture: which hackathons have a repo, which do not, and which repos are for hackathons not tracked yet.
export function mapReposToHackathons(repos = [], catalog = [], now = Date.now()) {
  const own = repos.filter(repo => !repo.fork);
  const byHackathon = new Map(catalog.map(event => [event.id, []]));
  const untracked = [];
  const other = [];
  for (const repo of own) {
    const match = matchRepo(repo, catalog);
    if (match && match.score >= 2) byHackathon.get(match.id).push({...repo, evidence:match.source});
    else if ((repo.claims ?? []).length || /hack|buildathon|challenge|sprint|jam|cup|athon/i.test(repo.name + ' ' + (repo.description ?? ''))) {
      untracked.push({...repo, guess:(repo.claims ?? [])[0] ?? repo.name.replace(/[-_]+/g,' ').trim()});
    }
    else other.push(repo);
  }
  const rows = catalog.map(event => {
    const linked = (byHackathon.get(event.id) ?? []).sort((a,b) => String(b.pushed ?? '').localeCompare(String(a.pushed ?? '')));
    const deadline = event.submit ?? event.apply ?? event.reported ?? null;
    const ts = toTime(deadline);
    const open = ts >= now;
    const state = linked.length ? 'started' : open ? 'not-started' : 'missed';
    return {id:event.id, title:event.title, platform:event.platform, source:event.source, deadline, ts, open, state, repos:linked};
  });
  rows.sort((a,b) => ({'not-started':0, started:1, missed:2}[a.state] - {'not-started':0, started:1, missed:2}[b.state]) || a.ts - b.ts);
  return {rows, untracked, other, forks:repos.filter(repo => repo.fork)};
}

// Prefilled "new repository" link so a new project is mapped automatically from day one.
export function newRepoUrl(event) {
  const slug = event.title.split('·')[0].replace(/[^A-Za-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,60);
  const params = new URLSearchParams({name:slug, description:'Built for ' + event.title, visibility:'public'});
  return 'https://github.com/new?' + params.toString();
}

export function readmeStarter(event) {
  return [
    '# ' + event.title.split('·')[0].trim() + ' project',
    '',
    '> Built for **' + event.title + '** (' + (event.platform ?? 'organizer') + ').',
    '> Deadline: ' + (event.submit ?? event.apply ?? 'see the official page') + ' · Official page: ' + (event.source ?? ''),
    '',
    '## What it does',
    '',
    '## How to run it',
    ''
  ].join('\n');
}

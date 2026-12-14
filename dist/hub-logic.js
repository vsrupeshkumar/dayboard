// Pure logic for the hackathon explorer, calendar and personal dashboard.
// No DOM access here, so every function can be tested with Node.
// Organisers publish dates in India time (IST, +05:30). Calendar days are shown in the viewer's own time zone.

export const ORGANISER_OFFSET = '+05:30';
export const DAY_MS = 86400000;
export const WEEK_MS = 7 * DAY_MS;

// Facts taken from the repository's own pages. Anything not listed here shows as "Not listed".
export const hubFacts = {
  'foss-hack-2027': {
    mode:'Hybrid', location:'India (Indian nationals)', team:'Team', teamSize:'1–4', students:'Open', kind:'Software & hardware',
    regOpens:'2027-01-15',
    schedule:[{role:'build',start:'2027-02-01',end:'2027-02-28',label:'Hacking period'}]
  },
  nightshift: {
    mode:'Online', location:'Online', team:'Team', teamSize:'up to 4', students:'Working professionals only', kind:'Software',
    schedule:[
      {role:'build',start:'2026-12-17',end:'2026-12-23',label:'Agent build and overnight runs'},
      {role:'results',label:'Winners announced: early January 2027 (exact date not published)',undated:true}
    ]
  },
  hackz: {
    mode:'Hybrid', location:'Chennai, India', kind:'Themed tracks',
    note:'Round 1 proposal is submitted online; the finale is in person.',
    schedule:[{role:'pitch',start:'2027-01-29',end:'2027-01-30',label:'In-person finale'}]
  },
  iqoo: {
    mode:'Hybrid', location:'India', team:'Team', teamSize:'1–3', kind:'Product and developer tools',
    schedule:[
      {role:'submission',start:'2026-12-08',end:'2026-12-15',label:'Idea submission window'},
      {role:'build',start:'2026-12-16',end:'2026-12-20',label:'Prototype period'},
      {role:'pitch',start:'2026-12-26',end:'2026-12-27',label:'Offline finale'}
    ]
  }
};

// Roles decide colour: blue opens, green building, orange submission window, red deadline, purple evaluation or pitching, grey once finished.
export const roleColour = {
  regOpen:'blue', build:'green', submission:'orange', regDeadline:'red', subDeadline:'red', pitch:'purple', results:'purple'
};
export const roleLabel = {
  regOpen:'Registration opens', build:'Building period', submission:'Idea submission', regDeadline:'Registration deadline',
  subDeadline:'Project submission deadline', pitch:'Evaluation or pitching', results:'Results announcement'
};

// Dates like 2026-12-15 mean the whole day in IST. Dates with a time and offset are used as written.
export function toInstant(value, endOfDay = false) {
  if (!value) return null;
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return Date.parse(value + (endOfDay ? 'T23:59:59' : 'T00:00:00') + ORGANISER_OFFSET);
  }
  const t = Date.parse(value);
  return Number.isNaN(t) ? null : t;
}

// Local calendar day (YYYY-MM-DD) of an instant in the viewer's time zone.
export function dayKey(ms, zone = 'UTC') {
  return new Intl.DateTimeFormat('en-CA', {timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(ms));
}

// Build one event list from the tracked hackathons. Each event has start, end (ms), role and label.
export function buildEvents(hackathons, facts = hubFacts) {
  const out = [];
  for (const h of hackathons) {
    const f = facts[h.id] ?? {};
    const push = (role, start, end, label, extra = {}) => {
      if (start == null) return;
      out.push({hackId:h.id,hackTitle:h.title,role,colour:roleColour[role],label:label ?? roleLabel[role],start,end:end ?? start,...extra});
    };
    if (f.regOpens) push('regOpen', toInstant(f.regOpens), toInstant(f.regOpens, true), roleLabel.regOpen, {allDay:true});
    if (h.apply) push('regDeadline', toInstant(h.apply, /^\d{4}-\d{2}-\d{2}$/.test(h.apply)), toInstant(h.apply, /^\d{4}-\d{2}-\d{2}$/.test(h.apply)), roleLabel.regDeadline);
    if (h.submit) push('subDeadline', toInstant(h.submit, /^\d{4}-\d{2}-\d{2}$/.test(h.submit)), toInstant(h.submit, /^\d{4}-\d{2}-\d{2}$/.test(h.submit)), roleLabel.subDeadline);
    for (const s of f.schedule ?? []) {
      if (s.undated) continue;
      push(s.role, toInstant(s.start), toInstant(s.end, true), s.label, {allDay:true});
    }
  }
  return out.filter(e => Number.isFinite(e.start) && Number.isFinite(e.end)).sort((a,b) => a.start - b.start || a.hackTitle.localeCompare(b.hackTitle));
}

export function eventColour(ev, now = Date.now()) {
  return ev.end < now ? 'grey' : ev.colour;
}

// Events that touch a given local day (multi-day events appear on every day they cover).
export function eventsOnDay(events, key, zone = 'UTC') {
  return events.filter(e => dayKey(e.start, zone) <= key && key <= dayKey(e.end, zone));
}

export function overlaps(a, b) {
  return a.start < b.end && b.start < a.end;
}

// Pairs of events that overlap in time, e.g. two hackathons whose building periods collide.
export function overlappingPairs(events) {
  const pairs = [];
  for (let i = 0; i < events.length; i++) {
    for (let j = i + 1; j < events.length; j++) {
      if (events[i].hackId !== events[j].hackId && overlaps(events[i], events[j])) pairs.push([events[i], events[j]]);
    }
  }
  return pairs;
}

// One summary per hackathon with the fields used by filters, search and cards.
export function summarise(hackathons, events, details = {}, now = Date.now(), facts = hubFacts) {
  return hackathons.map(h => {
    const f = facts[h.id] ?? {};
    const mine = events.filter(e => e.hackId === h.id);
    const regDeadlines = mine.filter(e => e.role === 'regDeadline' && e.end >= now).map(e => e.end);
    const subDeadlines = mine.filter(e => e.role === 'subDeadline' && e.end >= now).map(e => e.end);
    const starts = mine.map(e => e.start);
    const ends = mine.map(e => e.end);
    const first = starts.length ? Math.min(...starts) : null;
    const last = ends.length ? Math.max(...ends) : null;
    const d = details[h.id] ?? {};
    const tracks = d.tracks ?? [];
    const regOpen = mine.find(e => e.role === 'regOpen');
    const nextReg = regDeadlines.length ? Math.min(...regDeadlines) : null;
    const nextSub = subDeadlines.length ? Math.min(...subDeadlines) : null;
    const timing = {
      upcoming: first != null && first > now,
      ongoing: first != null && last != null && first <= now && now <= last,
      regOpen: nextReg != null && (!regOpen || regOpen.start <= now),
      closingSoon: nextReg != null && nextReg - now <= WEEK_MS,
      submitSoon: nextSub != null && nextSub - now <= WEEK_MS
    };
    return {
      id:h.id,
      title:h.title,
      platform:h.platform ?? 'Not listed',
      source:h.source ?? '',
      mode:f.mode ?? 'Not listed',
      location:f.location ?? 'Not listed',
      team:f.team ?? 'Not listed',
      teamSize:f.teamSize ?? '',
      students:f.students ?? 'Not listed',
      kind:f.kind ?? 'Not listed',
      note:f.note ?? h.note ?? '',
      cost:'Not listed',
      prize:d.pool ?? '',
      tracks,
      first, last,
      nextRegDeadline:nextReg,
      nextSubDeadline:nextSub,
      nextDeadline:[nextReg,nextSub].filter(v => v != null).sort((a,b) => a - b)[0] ?? null,
      timing,
      events:mine
    };
  });
}

export const defaultFilters = () => ({q:'',timing:[],mode:[],cost:'',team:'',students:'',kind:'',location:'',organiser:'',prizeOnly:false,sort:'deadline'});

export function hasActiveFilters(f) {
  return Boolean(f.q.trim() || f.timing.length || f.mode.length || f.cost || f.team || f.students || f.kind || f.location.trim() || f.organiser.trim() || f.prizeOnly);
}

// Every word in the query must appear somewhere in the searchable text.
export function matchesQuery(s, q) {
  const tokens = q.toLowerCase().split(/\s+/).filter(Boolean);
  if (!tokens.length) return true;
  const hay = [s.title,s.platform,s.mode,s.location,s.kind,s.note,s.prize,...s.tracks].join(' ').toLowerCase();
  return tokens.every(t => hay.includes(t));
}

export function applyFilters(list, f, now = Date.now()) {
  const loc = f.location.trim().toLowerCase();
  const org = f.organiser.trim().toLowerCase();
  const out = list.filter(s => {
    if (!matchesQuery(s, f.q)) return false;
    if (f.timing.length && !f.timing.some(k => s.timing[k])) return false;
    if (f.mode.length && !f.mode.includes(s.mode)) return false;
    if (f.cost && s.cost !== f.cost) return false;
    if (f.team && s.team !== f.team) return false;
    if (f.students && s.students !== f.students) return false;
    if (f.kind && !s.kind.toLowerCase().includes(f.kind.toLowerCase())) return false;
    if (loc && !s.location.toLowerCase().includes(loc)) return false;
    if (org && !s.platform.toLowerCase().includes(org)) return false;
    if (f.prizeOnly && !s.prize) return false;
    return true;
  });
  const byDeadline = (a,b) => (a.nextDeadline ?? Infinity) - (b.nextDeadline ?? Infinity) || a.title.localeCompare(b.title);
  if (f.sort === 'title') out.sort((a,b) => a.title.localeCompare(b.title));
  else if (f.sort === 'start') out.sort((a,b) => (a.first ?? Infinity) - (b.first ?? Infinity) || a.title.localeCompare(b.title));
  else out.sort(byDeadline);
  return out;
}

export function paginate(list, page, size) {
  const pages = Math.max(1, Math.ceil(list.length / size));
  const current = Math.min(Math.max(1, page), pages);
  const start = (current - 1) * size;
  return {items:list.slice(start,start + size),page:current,pages,total:list.length};
}

// Remaining time as a short readable string.
export function formatRemaining(ms) {
  if (ms == null) return '';
  if (ms <= 0) return 'Ended';
  const d = Math.floor(ms / DAY_MS);
  const h = Math.floor((ms % DAY_MS) / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  if (d > 0) return `${d}d ${h}h`;
  if (h > 0) return `${h}h ${m}m`;
  if (m > 0) return `${m}m ${s}s`;
  return `${s}s`;
}

// Urgent when a deadline is within 48 hours.
export const isUrgent = (ms, now = Date.now()) => ms != null && ms - now > 0 && ms - now <= 2 * DAY_MS;

const icsStamp = ms => new Date(ms).toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
const icsText = s => String(s).replace(/\\/g,'\\\\').replace(/;/g,'\\;').replace(/,/g,'\\,').replace(/\r?\n/g,'\\n');

export function toIcs(events, now = Date.now()) {
  const lines = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Dayboard//Hackathon calendar//EN','CALSCALE:GREGORIAN'];
  events.forEach((e,i) => {
    lines.push('BEGIN:VEVENT',
      `UID:${e.hackId}-${e.role}-${i}@dayboard`,
      `DTSTAMP:${icsStamp(now)}`,
      `DTSTART:${icsStamp(e.start)}`,
      `DTEND:${icsStamp(e.end + 1000)}`,
      `SUMMARY:${icsText(e.hackTitle + ' · ' + e.label)}`,
      `DESCRIPTION:${icsText(e.label + ' for ' + e.hackTitle + '. Dates are in India time and shown in UTC here.')}`,
      'END:VEVENT');
  });
  lines.push('END:VCALENDAR');
  return lines.join('\r\n');
}

export function googleCalendarUrl(e) {
  const f = ms => icsStamp(ms);
  const p = new URLSearchParams({
    action:'TEMPLATE',
    text:`${e.hackTitle} · ${e.label}`,
    dates:`${f(e.start)}/${f(e.end + 1000)}`,
    details:`${e.label} for ${e.hackTitle}`
  });
  return `https://calendar.google.com/calendar/render?${p.toString()}`;
}

// Which reminders are due: start or deadline within the window, not yet announced.
export function dueReminders(events, reminders, notified, now = Date.now(), windowMs = DAY_MS) {
  return events.filter(e => reminders[e.hackId] && e.end >= now && e.start - now <= windowMs && !notified[`${e.hackId}|${e.role}|${e.start}`]);
}

// Tests for the hackathon explorer, calendar and personal dashboard logic.
// Run with: node tests/hub-logic.test.mjs
import assert from 'node:assert/strict';
import {
  toInstant, dayKey, buildEvents, summarise, applyFilters, paginate, defaultFilters, overlappingPairs,
  eventsOnDay, toIcs, googleCalendarUrl, dueReminders, formatRemaining, isUrgent, eventColour, hubFacts
} from '../dist/hub-logic.js';
import {hackathons} from '../dist/opportunities.js';
import {eventDetails} from '../dist/event-details.js';

let passed = 0;
const test = (name, fn) => { fn(); passed++; console.log('ok -', name); };

// A fixed "now" so countdown and timing tests never depend on the clock.
const NOW = Date.parse('2026-12-14T06:00:00Z');
const fake = (over) => ({id:'x',title:'X',platform:'P',...over});

test('date-only organiser dates mean the whole IST day', () => {
  assert.equal(toInstant('2026-12-17'), Date.parse('2026-12-17T00:00:00+05:30'));
  assert.equal(toInstant('2026-12-17', true), Date.parse('2026-12-17T23:59:59+05:30'));
});

test('timed dates with an offset are used as written', () => {
  assert.equal(toInstant('2026-12-15T10:00:00+05:30'), Date.parse('2026-12-15T04:30:00Z'));
  assert.equal(toInstant(''), null);
  assert.equal(toInstant('not a date'), null);
});

test('day keys follow the viewer time zone, not IST', () => {
  // 2026-12-16 20:00 UTC is 17 Dec in India but still 16 Dec in New York.
  const ms = Date.parse('2026-12-16T20:00:00Z');
  assert.equal(dayKey(ms, 'Asia/Kolkata'), '2026-12-17');
  assert.equal(dayKey(ms, 'America/New_York'), '2026-12-16');
});

test('Night Shift builds events from its real dates and spans its build week', () => {
  const events = buildEvents(hackathons);
  const ns = events.filter(e => e.hackId === 'nightshift');
  const build = ns.find(e => e.role === 'build');
  assert.ok(build, 'build period exists');
  assert.ok(build.end > build.start, 'multi-day build is a span');
  assert.equal(build.colour, 'green');
  const sub = ns.find(e => e.role === 'subDeadline');
  assert.equal(sub.colour, 'red');
  assert.equal(dayKey(sub.end, 'Asia/Kolkata'), '2026-12-23');
  // Undated results entry must not produce a calendar event.
  assert.equal(ns.filter(e => e.role === 'results').length, 0);
});

test('events that span days appear on every day they cover', () => {
  const events = buildEvents(hackathons).filter(e => e.hackId === 'nightshift' && e.role === 'build');
  for (const d of ['2026-12-17','2026-12-20','2026-12-23']) {
    assert.equal(eventsOnDay(events, d, 'Asia/Kolkata').length, 1, d);
  }
  assert.equal(eventsOnDay(events, '2026-12-24', 'Asia/Kolkata').length, 0);
});

test('colour turns grey once an event has finished', () => {
  const e = {colour:'green', end: NOW - 1000};
  assert.equal(eventColour(e, NOW), 'grey');
  assert.equal(eventColour({colour:'green', end: NOW + 1000}, NOW), 'green');
});

test('overlapping periods from different hackathons are detected; same-hackathon periods are not paired', () => {
  const a = {hackId:'a', start:100, end:200};
  const b = {hackId:'b', start:150, end:250};
  const c = {hackId:'a', start:160, end:170};
  assert.equal(overlappingPairs([a,b]).length, 1);
  assert.equal(overlappingPairs([a,c]).length, 0);
  assert.equal(overlappingPairs([{hackId:'a',start:0,end:10},{hackId:'b',start:10,end:20}]).length, 0, 'touching is not overlapping');
});

test('summaries mark timing correctly against a fixed clock', () => {
  const events = buildEvents(hackathons);
  const summaries = summarise(hackathons, events, eventDetails, NOW);
  const ns = summaries.find(s => s.id === 'nightshift');
  assert.equal(ns.timing.upcoming, true, 'Night Shift starts after 14 Dec 2026');
  assert.equal(ns.timing.submitSoon, false, 'Night Shift submission is 9+ days away from 14 Dec');
  const lateNow = Date.parse('2026-12-18T00:00:00Z');
  const later = summarise(hackathons, events, eventDetails, lateNow).find(s => s.id === 'nightshift');
  assert.equal(later.timing.submitSoon, true, 'Night Shift submission is within 7 days from 18 Dec');
  assert.equal(ns.mode, 'Online');
  assert.equal(ns.cost, 'Not listed', 'cost is never invented');
  assert.equal(ns.prize, eventDetails.nightshift?.pool ?? '', 'prize text comes from the event details');
  const unknown = summaries.find(s => s.id === 'hackz');
  assert.equal(unknown.students, 'Not listed', 'no student eligibility data means Not listed');
});

test('combined filters are ANDed across groups and ORed within a group', () => {
  const summaries = summarise(hackathons, buildEvents(hackathons), eventDetails, NOW);
  const f = {...defaultFilters(), mode:['Online','Hybrid'], students:'Working professionals only'};
  const ids = applyFilters(summaries, f, NOW).map(s => s.id);
  assert.deepEqual(ids, ['nightshift']);
  const hybrid = applyFilters(summaries, {...defaultFilters(), mode:['Hybrid']}, NOW).map(s => s.id).sort();
  assert.ok(hybrid.includes('foss-hack-2027') && hybrid.includes('iqoo') && hybrid.includes('hackz'));
  assert.ok(!hybrid.includes('nightshift'));
});

test('search needs every word to match and is case-insensitive', () => {
  const summaries = summarise(hackathons, buildEvents(hackathons), eventDetails, NOW);
  assert.deepEqual(applyFilters(summaries, {...defaultFilters(), q:'NIGHT shift'}, NOW).map(s => s.id), ['nightshift']);
  assert.equal(applyFilters(summaries, {...defaultFilters(), q:'night chennai'}, NOW).length, 0);
});

test('a filter that matches nothing returns an empty list, not an error', () => {
  const summaries = summarise(hackathons, buildEvents(hackathons), eventDetails, NOW);
  assert.equal(applyFilters(summaries, {...defaultFilters(), mode:['Offline'], team:'Individual'}, NOW).length, 0);
});

test('pagination clamps the page and reports the total', () => {
  const list = Array.from({length: 20}, (_, i) => i);
  assert.deepEqual(paginate(list, 2, 8).items, [8,9,10,11,12,13,14,15]);
  assert.equal(paginate(list, 99, 8).page, 3);
  assert.equal(paginate([], 1, 8).pages, 1);
  assert.equal(paginate(list, 1, 8).total, 20);
});

test('remaining time reads naturally', () => {
  assert.equal(formatRemaining(0), 'Ended');
  assert.equal(formatRemaining(90_000), '1m 30s');
  assert.equal(formatRemaining(3 * 3600_000 + 60_000), '3h 1m');
  assert.equal(formatRemaining(2 * 86400_000 + 5 * 3600_000), '2d 5h');
  assert.equal(isUrgent(NOW + 3600_000, NOW), true);
  assert.equal(isUrgent(NOW + 5 * 86400_000, NOW), false);
});

test('ICS output is valid and escapes commas and semicolons', () => {
  const ev = {hackId:'t', hackTitle:'Build, ship; learn', label:'Submission deadline', role:'subDeadline', start:Date.parse('2026-12-23T18:29:00Z'), end:Date.parse('2026-12-23T18:29:00Z')};
  const ics = toIcs([ev], NOW);
  assert.ok(ics.startsWith('BEGIN:VCALENDAR\r\n'));
  assert.ok(ics.includes('BEGIN:VEVENT') && ics.includes('END:VEVENT'));
  assert.ok(ics.includes('DTSTART:20261223T182900Z'));
  assert.ok(ics.includes('SUMMARY:Build\\, ship\\; learn · Submission deadline'));
  assert.ok(ics.trimEnd().endsWith('END:VCALENDAR'));
});

test('Google Calendar link carries the dates in UTC', () => {
  const url = new URL(googleCalendarUrl({hackTitle:'T', label:'Deadline', start:Date.parse('2026-12-23T18:29:00Z'), end:Date.parse('2026-12-23T18:29:00Z')}));
  assert.equal(url.hostname, 'calendar.google.com');
  assert.equal(url.searchParams.get('dates'), '20261223T182900Z/20261223T182901Z');
});

test('reminders fire once per event and respect the window', () => {
  const ev = {hackId:'n', role:'regDeadline', label:'Registration deadline', hackTitle:'N', start:NOW + 3600_000, end:NOW + 3600_000};
  const reminders = {n:true};
  const notified = {};
  assert.equal(dueReminders([ev], reminders, notified, NOW, 24 * 3600_000).length, 1);
  notified[`${ev.hackId}|${ev.role}|${ev.start}`] = NOW;
  assert.equal(dueReminders([ev], reminders, notified, NOW, 24 * 3600_000).length, 0, 'no duplicate');
  assert.equal(dueReminders([{...ev,start:NOW + 5 * 86400_000,end:NOW + 5 * 86400_000}], reminders, {}, NOW, 24 * 3600_000).length, 0, 'outside window');
  assert.equal(dueReminders([ev], {}, {}, NOW, 24 * 3600_000).length, 0, 'only for reminders that are set');
});

test('facts only describe hackathons that exist in the tracked list', () => {
  const ids = new Set(hackathons.map(h => h.id));
  for (const id of Object.keys(hubFacts)) assert.ok(ids.has(id), `${id} is tracked`);
});

console.log(`\n${passed} hub logic tests passed`);

// Who may join each hackathon, as stated by its own rules or listing.
// Only add an entry when the official page says so. Anything missing shows as "not stated yet",
// never as "anybody can join", because the page may simply not say.
//   text:   the headline shown in the box, e.g. "Individuals or teams of 1–4"
//   min:    the minimum number of people required (1 means solo entries are allowed)
//   max:    the maximum team size, when stated
//   source: the page the rule came from
export const participation = {
  'foss-hack-2027': {
    text:'Individuals or teams of 1–4', min:1, max:4,
    source:'https://fossunited.org/fosshack/2027'
  },
  'frontier-security-2027': {
    text:'Teams of 1–4 · 18+ · open worldwide', min:1, max:4,
    note:'Solo entries allowed. Build during the 48 hours; existing projects not eligible. Team matching on Discord.',
    source:'https://luma.com/december-labs?k=c'
  },
  'sbi-ideationx-3': {
    text:'Teams of 2–4 · cross-college & cross-year allowed', min:2, max:4,
    note:'Solo entries not allowed. Students whose parents work at SBI Life Insurance cannot enter. Registered as Autominds (2/4).',
    source:'https://unstop.com/competitions/crp-ideationx-30-sbi-life-1826000'
  },
  'next-mile-challenge': {
    text:'Individuals or teams of 1–4 · UG/PG Engineering & Management', min:1, max:4,
    note:'Offline finale at IIT Madras Campus, Chennai (5–7 Feb 2027).',
    source:'https://unstop.com/competitions/the-next-mile-challenge-e-cell-iit-madras-x-iitm-fedex-smart-center-1868699'
  },
  'hero-campus-11': {
    text:'Teams of 1–3 · same institute · B.Tech/B.E./M.E./M.Tech & dual-degree', min:1, max:3,
    note:'All team members must be from the same institute and all must attempt the Online Assessment.',
    source:'https://unstop.com/competitions/crp-hero-campus-challenge-season-11-e-track-hero-campus-challenge-season-11-hero-motocorp-limited-1847518'
  },
  'csic-2': {
    text:'Teams of 1–3 · Indian citizens · B.Tech/M.Tech & startups (age ≤ 26)', min:1, max:3,
    note:'Students in a recognized college/university or early-stage cybersecurity startups.',
    source:'https://www.dsci.in/content/cyber-security-innovation-challenge-2.0'
  },
  'hackastra-1': {
    text:'Teams of 2–4 · a team is mandatory', min:2, max:4,
    note:'Open to UG/PG students across Engineering, Management, Arts/Science, Law, and Medical.',
    source:'https://unstop.com/hackathons/hackastra10-ellusion-the-technical-society-1870235'
  },
  'nest-3': {
    text:'Teams of 1–4 · pre-final & final-year students (+ faculty mentor in Build)', min:1, max:4,
    note:'Faculty mentor is required from Stage 2 Build onward (max 5 including mentor).',
    source:'https://hack2skill.com/event/nest3/'
  },
  'opencode-2026': {
    text:'Individual participation only · no teams', min:1, max:1,
    note:'Already registered on 16 Dec 2026. Register on events.geekhaven.in + Discord too.',
    source:'https://unstop.com/college-fests/opencode-indian-institute-of-information-technology-iiit-allahabad-547145'
  },
  'ey-techathon': {
    text:'Individuals or teams of 1–5 · UG & PG (full-time or part-time)', min:1, max:5,
    note:'Registered on 13 Dec 2026 (1/5). Open to any discipline in any India-based college.',
    source:'https://unstop.com/competitions/ey-techathon-70-ey-1839992'
  },
  'forge-2027': {
    text:'Individuals or teams of 1–4', min:1, max:4,
    note:'Hosted by Great Lakes Institute of Management on HackerEarth.',
    source:'https://www.hackerearth.com/challenges/hackathon/'
  },
  'sarvam-year-end': {
    text:'Solo or teams of up to 4 · open to all', min:1, max:4,
    note:'Online 5-day sprint (25–30 Dec 2026). Register on Luma.',
    source:'https://www.sarvam.ai/year-end-hackathon'
  },
  'road-safety-2027': {
    text:'Team of 1–4 members', min:1, max:4,
    source:'https://d8it4huxumps7.cloudfront.net/uploads/submissions_case/6b1a6a2a00aba_online_hackathon_submission_guidelines_1.pdf'
  },
  nightshift: {
    text:'Teams of up to 4 · working professionals only', max:4,
    note:'No minimum team size is stated, and students cannot enter.',
    source:'https://www.wemakedevs.org/hackathons/nightshift'
  },
};

export const NOT_STATED = 'Not stated yet. Check the official rules before you form a team.';

// Returns the headline, the minimum and the note for the "who can join" box.
export function participationFor(id) {
  const entry = participation[id];
  if (!entry) return {text:NOT_STATED, min:null, note:'', source:''};
  const min = entry.min ? (entry.min === 1 ? 'Solo entry allowed (minimum 1 person)' : `Minimum ${entry.min} people required`) : (entry.max ? 'Minimum not stated' : '');
  return {text:entry.text, min, note:entry.note ?? '', source:entry.source ?? ''};
}

// How each hackathon runs and when its final round happens, as stated on its page.
// Anything not listed shows as "Not stated". Add a row only from the official page.
export const roundInfo = {
  'foss-hack-2027': {mode:'Hybrid', final:'Not stated'},
  nightshift: {mode:'Online', final:'Winners announced early Jan 2027'},
  'frontier-security-2027': {mode:'Online', final:'Judging online on Sun 17 Jan 2027, 16:00–18:00 CET; winners announced the following week'},
  'road-safety-2027': {mode:'Online', final:'Not stated on the listing'},
  'sbi-ideationx-3': {mode:'Hybrid', final:'Zonal semi-finale and national grand finale: dates to be announced'},
  hackz: {mode:'Hybrid', final:'In-person finale, 29–30 Jan 2027'}
};

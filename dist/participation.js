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
  nightshift: {
    text:'Teams of up to 4 · working professionals only', max:4,
    note:'No minimum team size is stated, and students cannot enter.',
    source:'https://www.wemakedevs.org/hackathons/nightshift'
  },
  iqoo: {
    text:'Teams of 1–3', min:1, max:3,
    source:'https://iqoobuilderscup.reskilll.com/'
  }
};

export const NOT_STATED = 'Not stated yet. Check the official rules before you form a team.';

// Returns the headline, the minimum and the note for the "who can join" box.
export function participationFor(id) {
  const entry = participation[id];
  if (!entry) return {text:NOT_STATED, min:null, note:'', source:''};
  const min = entry.min ? (entry.min === 1 ? 'Solo entry allowed (minimum 1 person)' : `Minimum ${entry.min} people required`) : (entry.max ? 'Minimum not stated' : '');
  return {text:entry.text, min, note:entry.note ?? '', source:entry.source ?? ''};
}

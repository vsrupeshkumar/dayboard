const brief = (pool, tracks, awards, schedule, links = [], strategy = '', checklist = []) => ({
  pool,tracks,awards,schedule,links,strategy,checklist
});
const source = (label,url) => ({label,url});

export const eventDetails = {
  neo4j:brief('US$6,197 estimated hardware value',['Overall competition · Relate by Neo4j'],[
    ['First','Mac Studio · US$3,799 estimated'],['Second','Mac mini · US$1,499 estimated'],['Third','Mac mini · US$899 estimated']
  ],[['Build window','11 Nov–11 Dec 2026 (Pacific)'],['Judging','11–16 Dec 2026 (Pacific)'],['Results','17 Dec 2026, 6 p.m. PST']],[
    source('Official rules','https://relate.devpost.com/rules')
  ],
  'Build a local-first AI agent powered by Relate (embedded Neo4j graph DB) where Cypher multi-hop graph traversal unlocks reasoning vector RAG misses.',
  ['Show live Cypher graph queries in demo video','Keep runtime local/embedded via Relate','Ship clean schema diagram + seeded sample graph']),
  qnx:brief('US$50,000 cash across listed awards',[
    'Robotics & medical','Automotive & mobility','Low-level software','Developer tooling & host tools','Open-source contributions & ports'
  ],[
    ['Overall grand prize','US$10,000'],['Winner in each of five tracks','US$4,000 each'],['Runner-up in each of five tracks','US$2,000 each'],
    ['Honorable mentions','Three × US$1,000'],['Best tutorial and best QNX-specific use','US$3,500 each'],['Community choice','Feature and QNX merchandise']
  ],[['Build window','2 Nov–15 Dec 2026 (Eastern)'],['Judging','15–29 Jan 2027 (Eastern)'],['Results','4 Feb 2027, 2 p.m. EST']],[
    source('Official rules and awards','https://qnx.devpost.com/rules')
  ],
  'Target QNX SDP 8.0 and prove why hard real-time determinism/IPC matters (e.g. robotics control, low-level host tool, or OSS port); also publish a tutorial for the $3,500 bonus track.',
  ['Run natively on QNX SDP 8.0 (not generic Linux)','Benchmark latency/deterministic execution','Include build instructions + optional tutorial post']),
  'silicon-valley':brief('US$500+ advertised',['Open innovation'],[
    ['First','US$500 cash'],['Second through tenth','Placement recognition. No cash amounts listed.']
  ],[['Build and submit','8 Nov–15 Dec 2026 (Eastern)'],['Planned judging','16–20 Dec 2026'],['Results','21 Dec 2026, 9 a.m. EST']],[
    source('Organizer prize page','https://silicon-valley-buildathon.devpost.com/')
  ],
  'Ship a fast vertical MVP with a live deployed URL and crystal-clear 90-second product pitch; open-innovation rounds reward polish and immediate user value over complex slides.',
  ['Deploy working URL with zero auth blockers','Record tight 90s demo showing core loop','Cross-submit compatible original sprint artifacts where rules allow']),
  slay:brief('$4,500 cash + $1,000 Adaption credits + DevSwarm Pro',['Beginner Friendly','Open Ended','Machine Learning / AI'],[
    ['Grand Prize','US$2,000 cash + sponsor perks + 1 yr DevSwarm Pro'],['Runner-Up','US$1,200 cash + 1 yr DevSwarm Pro'],['3rd Place','US$800 cash + digital swag'],['Best Beginner Hack','US$500 cash (first-time builders)'],['Adaption Credits','US$1,000 × 3 winners (+$500 signup ref)'],['All Participants','1 mo FREE DevSwarm Pro (SLAYHACKS2026XDEVSWARM, exp Dec 31)']
  ],[['Submission deadline (Devpost)','26 Dec 2026, 3:30 AM IST (25 Dec, 5 PM EST)'],['Judging period','26–30 Dec 2026 (Eastern)'],['Results','31 Dec 2026, 6 PM EST']],[
    source('SLAY HACKS Devpost','https://slayy-hacks.devpost.com/'),source('Devpost schedule','https://slayy-hacks.devpost.com/details/dates'),source('Rules','https://slayy-hacks.devpost.com/rules')
  ],
  'Registered on Devpost (1,728+ participants). Judging weights: Innovation & Creativity (30 pts), Technical Execution & Complexity (30 pts), Design & UX (20 pts), Presentation & Impact (20 pts). Ship a working AI prototype with live demo, 2–4 min video, screenshots, and GitHub repo before Dec 26, 3:30 AM IST.',
  ['Deploy working AI prototype + live demo URL','Record 2–4 min demo video + take UI screenshots','Include public GitHub repo with setup instructions','Submit on Devpost before Dec 26, 2026 @ 3:30 AM IST']),
  'agentic-web':brief('US$10,000 public cash + US$2,750 public Otari credits',['Open agentic website','Separate employee award'],[
    ['First','US$5,000 cash + US$1,500 credits'],['Second','US$3,000 cash + US$750 credits'],['Third','US$2,000 cash + US$500 credits'],
    ['Employee award','US$250 Otari credits per eligible winner, per the rules']
  ],[['Build and submit','12 Nov 2026–11 Jan 2027 (Pacific)'],['Judging','11–18 Jan 2027 (Pacific)'],['Results','19 Jan 2027, 8 a.m. PST']],[
    source('Cognizant rules','https://cognizant-agenticweb.devpost.com/rules')
  ],
  'Co-hosted by Cognizant, MIT NANDA & Mozilla: ship a complete, polished agent-interoperable web product (open protocols, machine-readable capabilities, discovery + real multi-agent delegation), not a toy CLI wrapper.',
  ['Implement open agentic web discovery / NANDA interoperability','Show live agent-to-web end-to-end execution','Polish UI/UX for judging criterion #2 (Design)']),
  twilio:brief('US$30,000 cash',['Voice AI Agent','Voice-first NPC'],[
    ['First per track','US$7,500'],['Second per track','US$3,000'],['Honorable mentions','6 × US$1,500']
  ],[['Registration and submissions','1 Dec 2026–25 Jan 2027 (Pacific)'],['Judging','4–16 Feb 2027 (Pacific)'],['Results','19 Feb 2027, 2 p.m. PST']],[
    source('Twilio rules','https://twilio.devpost.com/rules')
  ],
  'Must run over live interactive telephony using Conversation Relay, Media Streams, Agent Connect, or Elastic SIP Trunking; the "Voice-first NPC" track typically has fewer entries than Voice AI Agent and rewards low-latency barge-in handling.',
  ['Expose a live testable phone number for judges','Use Twilio Conversation Relay or Media Streams','Minimize turn latency & handle interruptions smoothly']),
  hackout:brief('US$3,000 cash',['Finance','Biomedical','Sustainability','Lifestyle','Quantum'],[
    ['Grand prize','US$1,000'],['Winner per category','US$300 each'],['Community Impact','US$500']
  ],[['Judging','1–28 Feb 2027 (Eastern)'],['Results','28 Feb 2027, 9 a.m. EST']],[
    source('Rules and high-school eligibility','https://hackout-branchout.devpost.com/rules'),source('Devpost schedule','https://hackout-branchout.devpost.com/details/dates')
  ],
  'Verify eligibility first (strictly high-school students only); if ineligible, deprioritize or mentor younger builders rather than submitting.',
  ['Verify high-school eligibility rule before starting','Focus on Quantum or Biomedical if eligible']),
  adaptive:brief('₹6,00,000 advertised · ₹3,00,000 cash and ₹3,00,000 credits',['Individual model-building challenge'],[
    ['First','₹1,50,000 cash'],['Second','₹1,00,000 cash'],['Third','₹50,000 cash'],['Weekly giveaways','Equipment and additional benefits per organizer']
  ],[['Program runs','19 Nov–21 Dec 2026'],['Submission window','10–17 Dec 2026']],[
    source('HackCulture event guide','https://hackculture.io/blog/build-your-own-ai-model-adaptive-intelligence-challenge')
  ],
  'Adaption requires building/fine-tuning a custom model that measurably beats a base model benchmark AND releasing open weights; publish clean eval harnesses + Hugging Face container/weights by Dec 17.',
  ['Pick a concrete reasoning/coding/eval benchmark to beat','Log reproducible before/after base-model metrics','Release open weights + clean model card on HF']),
  aicd:brief('Trophy and recognition. Cash total unconfirmed.',['App + Agent','Country, continental and global rounds'],[
    ['Global winner','Title and trophy'],['Participation, finalist and winners','Verifiable certificates'],['Partner awards','Only as confirmed by organizers']
  ],[['Kickoff','16 Jan 2027'],['Country demos','8–21 Feb 2027'],['Global finals','6–7 Mar 2027'],['Results','15 Mar 2027']],[
    source('Official rules','https://aicommunitydays.ai/hackathon/rules'),source('India round','https://aicommunitydays.ai/hackathon/india')
  ],
  'Multi-stage format (India round -> Continental -> Global): pair an App + Agent architecture by Jan 5 registration and reuse your strongest agentic prototype cleanly for regional demo validation.',
  ['Register for India round before Jan 5, 2027','Build hybrid UI + autonomous agent workflow','Prepare live 3-minute regional demo deck']),
  climate:brief('Up to ₹35 lakh grant funding as described by the organizer',['Climate-tech startup incubation'],[
    ['Cohort funding','Grant support for selected startups, subject to organizer terms'],['Other support','Mentoring, pilot support and market access']
  ],[['Applications close','10 Dec 2026'],['Next stages','Shortlist and review, followed by cohort selection']],[
    source('Villgro and MBRDI program','https://climatetechincubator.villgroapps.org/')
  ],
  'Strict gate: requires DPIIT-recognized Indian startup, TRL ≥ 5 prototype, active paying customers, and alignment with Villgro/MBRDI climate/mobility pillars — do not spend application time without company eligibility.',
  ['Verify DPIIT registration & TRL ≥ 5 traction','Quantify measurable CO2/waste impact','Highlight commercial pilot readiness with MBRDI']),
  'foss-hack-2027':brief('₹5,00,000 prize pool',['Open Software','Open Hardware','Design','Open Knowledge & Commons','Other'],[
    ['Prize pool','₹5,00,000 in total; per-award split not published on the event page']
  ],[['Calls for partner projects, problem statements, mentors and judges','Till 15 Jan 2027'],['Registrations open','15 Jan 2027'],['Hacking starts','1 Feb 2027'],['Last day to register','15 Feb 2027'],['Final submission','28 Feb 2027'],['Results','To be announced']],[
    source('Official event page','https://fossunited.org/fosshack/2027'),
    source('Rules','https://fossunited.org/fosshack/rules'),
    source('Guidelines & FAQ','https://forum.fossunited.org/t/foss-hack-rules-guidelines-faq/3334'),
    source('Hackathon ideas on the forum','https://forum.fossunited.org/t/hackathon-ideas/159')
  ],
  'Build something new (Build) or improve an existing open project / partner problem statement (Contribute). Pick the track that fits, start a repo whose README says Built for **FOSS Hack 2027**, and register between 15 Jan and 15 Feb 2027.',
  ['Register on the FOSS Hack site after 15 Jan 2027 (before 15 Feb)','Pick a track and check partner problem statements by 15 Jan','Start the repo on 1 Feb with “Built for **FOSS Hack 2027**” in the README','Submit by 28 Feb 2027']),
  'sbi-ideationx-3':brief('₹13,00,000 total cash prize pool + goodies & trophies',['Gen Z & consumer relevance','AI & agentic AI','InsurTech & FinTech','Digital innovation','Data analytics & personalisation'],[
    ['First','₹10,00,000 + goodies & trophy'],['Second','₹2,00,000 + goodies & trophy'],['Third','₹1,00,000 + goodies & trophy'],['Semi-Finalists','Exclusive goodies & certificates']
  ],[['Registration deadline','25 Dec 2026, 11:59 PM IST'],['Round 1 · Idea Screening (2m video / 2-slide PPT)','2 Dec – 27 Dec 2026, 11:59 PM IST'],['Round 2 · Detailed Summary (8–10 slides + 2m video)','4 Jan 2027, 12:00 PM IST – 17 Jan 2027, 11:59 PM IST'],['Mentorship round','25–29 Jan 2027'],['Round 3 & 4 · Offline Zonal Semi-Final & Grand Finale','To be announced (in-person)']],[
    source('Official registration (Unstop)','https://unstop.com/competitions/crp-ideationx-30-sbi-life-1826000'),
    source('Event website','https://ideationx3.com/'),
    source('Guidebook AV (YouTube)','https://youtu.be/1jAAf0a0PyQ'),
    source('CIT internal tracking form','https://forms.gle/jDSeKWaFVwpQ3cWh9')
  ],
  'Registered as team Autominds (2/4) on 17 Dec 2026. Target Life Insurance specifically (General Insurance solutions are rejected). Submit a 2-minute video pitch or 2-slide deck by 27 Dec 2026, 11:59 PM IST showing a practical Gen Z protection/AI experience.',
  ['Submit Round 1 (2-minute video pitch or 2-slide PPT) on Unstop before 27 Dec 2026, 11:59 PM IST','Fill the CIT internal tracking Google Form in addition to Unstop','Prepare 8–10 slide deck + 2-min video for Round 2 (4–17 Jan 2027)']),
  'next-mile-challenge':brief('₹1,00,000 cash prize pool + certificates',['Logistics & supply chain innovation','Quizzes & problem-solving','Functional prototypes & scalable systems'],[
    ['1st Position','₹50,000 cash + Certificate'],['2nd Position','₹30,000 cash + Certificate'],['3rd Position','₹20,000 cash + Certificate'],['Round 3 qualifiers','Participation / Appreciation Certificate']
  ],[
    ['Round 1 · Preliminary Quiz','18 Dec 2026, 6:00 PM IST – 3 Jan 2027, 6:00 PM IST'],
    ['Round 2 · Problem Breakdown (3 slides)','4 Jan 2027, 12:00 AM IST – 14 Jan 2027, 11:59 PM IST'],
    ['Round 3 · Build & In-depth Analysis (7–8 slides)','16 Jan 2027, 12:00 AM IST – 26 Jan 2027, 11:59 PM IST'],
    ['Round 4 · Offline Presentation (IIT Madras Campus)','5 Feb 2027, 9:00 AM IST – 7 Feb 2027, 5:00 PM IST']
  ],[
    source('Official competition (Unstop)','https://unstop.com/competitions/the-next-mile-challenge-e-cell-iit-madras-x-iitm-fedex-smart-center-1868699')
  ],
  'FedEx Buildathon by E-Cell IIT Madras × IITM FedEx SMART Center. Clear the Round 1 online quiz by 3 Jan 2027, submit a sharp 3-slide Problem Breakdown (excluding cover/appendix) by 14 Jan, then build a working prototype + 7–8 slide deck by 26 Jan for the in-person IIT Madras finale (5–7 Feb).',
  ['Register on Unstop and complete Round 1 Quiz before 3 Jan 2027, 6:00 PM IST','Keep Round 2 strictly to 3 slides (cover + appendix excluded) with hyperlinks in the appendix','Build a functional logistics/supply-chain prototype for Round 3 (7–8 slides) by 26 Jan 2027']),
  'hero-campus-11':brief('Prizes worth ₹20,00,000 + Pre-Placement Interviews (PPIs)',['Hero MotoCorp E-Track (Engineering)','Strategy & scenario planning','Quizzes & AI Connect'],[
    ['Winners','₹2,50,000 + VIDA VX2 or Xtreme 160R each + PPI'],['1st Runners-Up','₹1,50,000 + VIDA VX2 or Xtreme 160R each + PPI'],['2nd Runners-Up','₹1,00,000 + PPI'],['National Finalists','PPI + goodies + discount up to ₹6,000 + Industry Immersion']
  ],[
    ['Registration deadline','26 Jan 2027, 11:59 PM IST'],
    ['Round 1 · Online Assessment (20 Qs, all members)','17 Dec 2026, 12:00 PM IST – 27 Jan 2027, 6:00 AM IST'],
    ['Think Like a Hero (social bonus)','17 Dec 2026, 12:45 PM IST – 27 Jan 2027, 12:00 PM IST'],
    ['Round 2 · AI Connect (leader, 1 attempt)','To be announced'],
    ['Round 3 · Semi Finale (≤10-slide PPT, 20 MB)','To be announced (10m pitch + 5m Q&A)'],
    ['Round 4 · Grand Finale (Delhi/NCR)','4 Mar 2027, 9:00 AM IST – 5 Mar 2027, 6:00 PM IST']
  ],[
    source('Official E-Track page (Unstop)','https://unstop.com/competitions/crp-hero-campus-challenge-season-11-e-track-hero-campus-challenge-season-11-hero-motocorp-limited-1847518'),
    source('Hero Campus Challenge hub (Unstop)','https://unstop.com/college-fests/hero-campus-challenge-season-11-hero-motocorp-limited-578765')
  ],
  'Every member of your 1–3 person same-institute team MUST individually complete the 20-question Online Assessment (timed per question, no backtracking) before 27 Jan 6 AM IST or the team score is void. Prepare a feasible, data-backed Hero MotoCorp mobility/tech scenario for Round 2 AI Connect (leader gets 1 attempt) and Semi-Final (≤10 slides).',
  ['Register a 1–3 member same-institute E-School team before 26 Jan 2027, 11:59 PM IST','Ensure ALL team members complete the Round 1 Online Assessment before 27 Jan 2027, 6:00 AM IST','Attempt Round 2 AI Connect early (only 1 attempt for team leader) and keep Semi-Final deck ≤10 slides / 20 MB']),
  'csic-2':brief('INR 51 Lakhs total prize pool (cash, seed money, IP support & subscriptions)',[
    'PS-01 Computer & Network Security','PS-02 Mobile Device Security','PS-03 Systems & Software Security','PS-04 Hardware Security','PS-05 Security in Futuristic Technologies',
    'PS-06 Cryptography','PS-07 Distributed Wireless Networks','PS-08 Cyber Forensics','PS-09 Governance, Operations & Privacy','PS-10 Fintech Security'
  ],[
    ['1st Prize','₹5,00,000'],['2nd Prize','₹3,50,000'],['3rd Prize','₹2,50,000'],
    ['10 Domain Winners','₹1,00,000 each (₹10L total)'],['Women in Cyber Award','₹1,50,000'],
    ['Stage 3 Seed Money','₹30,000 each to 50 teams (₹15L)'],['IP & Patent Support','₹2,00,000 for top 3 teams'],['Subscriptions','LinkedIn Premium, Claude Pro, GitHub (₹6.53L pool)']
  ],[
    ['Stage 1 · Idea Submission','Register on IVP Portal & pick 1 problem statement'],
    ['Stage 2 · MVP','Build working Minimum Viable Product with mentorship'],
    ['Stage 3 · Beta & Grand Finale','50 teams receive seed money for Beta & national finale']
  ],[
    source('CSIC 2.0 official page (DSCI)','https://www.dsci.in/content/cyber-security-innovation-challenge-2.0'),
    source('IVP Registration Portal','https://ivp.isea.app/'),
    source('CSIC 2.0 Rule Book (PDF)','https://www.dsci.in/files/content/documents/2026/CSIC_2.0-Rule-Book.pdf'),
    source('CSIC 2.0 Brochure (PDF)','https://www.dsci.in/files/content/documents/2026/CSIC_2.0_Brochure.pdf'),
    source('CSIC 2.0 FAQs (PDF)','https://www.dsci.in/files/content/documents/2026/CSIC-2.0-FAQs.pdf')
  ],
  'Pick a high-leverage problem statement from PS-01/PS-03/PS-05/PS-10 (Systems, Network, Futuristic Tech, or Fintech Security) where you can ship a deployable, BFSI/telecom/healthcare-ready prototype. Top 50 Stage 3 teams get ₹30,000 seed money each plus IP/patent support for top 3.',
  ['Register your 1–3 member team on the IVP Portal (ivp.isea.app)','Select 1 problem statement from the 10 DSCI PDFs and read the Rule Book','Submit Stage 1 Idea and build toward Stage 2 MVP & Stage 3 Beta']),
  'hackastra-1':brief('Prizes worth ₹92,10,000 (₹60,000 cash + software licences + AI credits)',['5 innovation tracks','Software development'],[
    ['Top 3 teams (cash)','₹60,000 cash + Certificate'],['Top 3 teams (licences)','₹16,00,000 worth software licences'],['Participants','₹75,50,000 worth AI credits, swags & goodies + Certificate']
  ],[
    ['Round 1 · PPT Submission (Unstop)','1 Jan 2027 – 7 Feb 2027, 4:15 PM IST'],
    ['Round 2 · 24-Hour Grand Finale','26–27 Feb 2027 (Tentative)']
  ],[
    source('Official hackathon page (Unstop)','https://unstop.com/hackathons/hackastra10-ellusion-the-technical-society-1870235'),
    source('Round 1 Problem Statements (Drive)','https://drive.google.com/file/d/1-oAgUlhZ3ZhkL8EyRVhybNgBD5od406T/view?usp=drive_link'),
    source('Growth Loop (swags registration)','https://www.growth-loop.in/?page=events&ev=7d47718e-df97-49ad-8047-ccc7aee54cfa&ref=secretory-a70e2b')
  ],
  'Form a 2–4 member team, pick a problem statement from the Round 1 Drive PDF, and submit a clear PPT on Unstop before 7 Feb 2027 (4:15 PM IST). Also complete the Growth Loop registration to unlock participant AI credits and swags.',
  ['Form a team of 2–4 members and review the Round 1 Problem Statements PDF','Complete Growth Loop registration for AI credits & swags','Submit Round 1 PPT on Unstop before 7 Feb 2027, 4:15 PM IST']),
  'bhashini-lepcha-bhutia':brief('BHASHINI × Govt of Sikkim prize pool (see official page)',['Lepcha & Bhutia language technology'],[],[['Submission deadline','31 Dec 2026']],[source('BHASHINI announcement','https://x.com/_BHASHINI/status/2138307877575991536')],'Confirm the official rules, the time, and the submission format on the BHASHINI page before building anything.',['Confirm the official page link','Check the closing time','Prepare dataset and ASR/TTS scope']),
  'craft-n-code-up':brief('Listed on Unstop and Techsnap; prize details on the organiser page',['Cybersecurity','HealthTech','EdTech','IoT'],[],[['Applications and submission close','31 Dec 2026, 11:59 PM IST']],[source('Techsnap listing','https://techsnap.in/hackathons/craft-n-code-up-3cbf2789')],'Submit a complete, working idea before the cut-off. Choose one track and keep the scope small.',['Form a team of 2–4','Pay the ₹299 fee if required','Submit before 11:59 PM IST']),
  'versehack-1':brief('Listed on Unstop; prize details on the organiser page',['Open innovation (students)'],[],[['Round 1 submission','31 Dec 2026, 11:59 PM IST'],['Round 1 results','3 Jan 2027']],[source('Listing','https://hackathonradar.com/database/hackathon/versehack-1-0-open-innovation-hackathon-2026')],'Submit one idea and prototype before the cut-off. Judging looks at originality, feasibility and impact.',['Confirm student eligibility','Submit idea and prototype by 11:59 PM IST']),
  'first-orbit-kepler':brief('Listed by AiChargeLabs; prize details on the organiser page',['Build any app with Kepler'],[],[['Registration and submission close','31 Dec 2026, 23:59 IST'],['Winners announced','1 Jan 2027']],[source('Kepler hackathon page','https://kepler.aichargelabs.com/hackathon/')],'Create the PR with Kepler, then publish a public GitHub repo with the PR and a public LinkedIn post before the cut-off.',['Register on the Kepler page','Make a public GitHub PR created with Kepler','Post on LinkedIn before 23:59 IST']),
  'hacknova-27':brief('Listed on Unstop; prize details on the organiser page',['National-level innovation'],[],[['Phase 1 PPT submission','31 Dec 2026']],[source('Unstop listing','https://unstop.com/hackathons/hacknova27-20-bharati-vidyapeeth-deemed-to-be-university-1772235')],'Submit a short PPT with one clear problem, one solution, and the team roles.',['Form a team of 2–4','Submit the Phase 1 PPT by 31 Dec']),
  'iris-5-sign-language':brief('$7.5k prize pool (Sign-Speak)',['Sign language recognition with IRIS 5 API'],[['Prize pool','$7,500']],[['Registration and submission close','31 Dec 2026, 23:59 US Eastern']],[source('Hack123 listing','https://hack123.henryht.sh/en/h/iris-5-sign-speak-hackathon-2026')],'Build a working prototype with the IRIS 5 API and submit a demo video of three minutes or less.',['Register on the organiser page','Submit a working prototype and a 3-minute demo video']),
  'wemakedevs-checkmate':brief('$10,000 team prize (or $5,000 cash); iPhone 18 Pro each or $3,000 cash for 2nd; PS5 GTA VI bundle each or $2,000 cash for 3rd; iPad for best blog post; swag for top 20; $1,000 Firedrill side track',['Build a Chainguard Check that catches a real mistake before it reaches main'],[['1st place','$10,000 cash or a fully paid team trip to the Cloud Native Hackathon, 15 Mar 2027'],['2nd place','iPhone 18 Pro each, or $3,000 cash'],['3rd place','PS5 GTA VI bundle each, or $2,000 cash'],['Side track (Firedrill)','$1,000 cash + interview call'],['Best blog post','iPad']],[['Hacking starts','28 Jan 2027, midnight IST'],['Submissions close','31 Jan 2027, midnight IST (end of day 31 Jan)'],['Winner announcement','Not published']],[source('Checkmate page','https://wemakedevs.org/hackathons/checkmate'),source('Rules','https://wemakedevs.org/hackathons/checkmate/rules'),source('Resources','https://wemakedevs.org/hackathons/checkmate/resources')],'Pick a mistake you never want in main (a leaked password, a deleted test) and build a Check for it. Each submission needs a public repo with a .chainguard folder, a README, an open-source licence, one best save and a demo of 3 minutes or less. Fail it on purpose, then fix it and show the pass.',['Sign up for Chainguard Checks (everyone on the team) and copy the organisation ID','Register on WeMakeDevs with the organisation ID','Build one Check, plant the problem, record a 3-minute demo, write the README']),
  'wemakedevs-health-hacks':brief('Top 10 teams $1,000 each in AWS credits; Amazon fast-track interviews for up to 10 students (not guaranteed); $1,000 Firedrill side track; certificate for all who submit',['Health and wellbeing: food, fitness, sleep, mental wellbeing, medicines, getting to a doctor'],[['Top 10 teams','$1,000 each in AWS credits'],['Fast-track','Up to 10 students put forward to Amazon (6-month internship or full-time); not guaranteed'],['Side track (Firedrill)','$1,000 cash + interview call for the top team'],['All submitters','Certificate']],[['Build starts','7 Jan 2027, 8 AM IST'],['Submission form closes','10 Jan 2027, midnight IST'],['Winner announcement','Not published (posted on the hackathon page and emailed)']],[source('Health Hacks page','https://www.wemakedevs.org/aws/health'),source('Tour rules','https://www.wemakedevs.org/aws/rules')],'Must build on AWS and show it in the video (naming AWS in the writeup is not enough). Only work started after the clock starts counts. Verify student status on AWS Builder Center early. Use sample data only, never real medical records.',['Verify student status on AWS Builder Center','Join the WeMakeDevs space on Builder Center','Build one feature that runs end to end; record a demo under 3 minutes']),
  'beyond-tomorrow-2':brief('$1,750 total: $1,000 first, $500 second, $250 third (one winner each, per the Devpost listing)',['Artificial Intelligence','Healthcare Tech','FinTech','Climate Tech','Smart Cities','Cybersecurity','Education Innovation','SpaceTech','Future of Work'],[['1st place','$1,000'],['2nd place','$500'],['3rd place','$250']],[['Devpost submission deadline','3 Jan 2027, 5:00 PM EST (4 Jan, 3:30 AM IST)'],['Official registration end','10 Jan 2027'],['Round 1 evaluation (by email)','5–20 Jan 2027'],['Round 2 live online presentations','21–25 Jan 2027'],['Results','30 Jan 2027 (site); 31 Jan, 9:00 AM EST (Devpost)']],[source('Devpost listing','https://beyondtomorrow-summit.devpost.com/'),source('Devpost dates','https://beyondtomorrow-summit.devpost.com/details/dates'),source('Official site','https://beyondtomorrowsummit.com/'),source('Register','https://beyondtomorrowsummit.com/register')],'Submit a GitHub repo, a demo video, a pitch deck and screenshots, with a working prototype or MVP. Judged 25% technical implementation, 20% innovation, 20% problem relevance and impact, 15% feasibility and scalability, 10% UX, 10% presentation. Pick one track and build one narrow feature that works.',['Submit on Devpost before 3 Jan, 5:00 PM EST','Prepare GitHub repo, demo video, deck and screenshots','Prepare a live 10-minute walkthrough for Round 2 (21–25 Jan)']),
  'iitm-c2g-startup':brief('₹50 lakh total: ₹5 lakh each for 10 winning startups (from poster; unverified)',[],[['Winners','10 startups × ₹5 lakh']],[['Registration deadline','15 Jan 2027'],['Event','13–14 Feb 2027, IIT Madras, Chennai']],[source('Registration form','https://docs.google.com/forms/d/e/1FAIpQLScZcsmZVmZNMbZOkltHuPsw3GEZwJr9kspSTi3tLv0R2SYgQw/viewform')],'Details come from the poster QR code and no public listing was found. Confirm the deadline, startup eligibility and team size with the organisers before you register, then build a startup-ready prototype with a clear business case.',['Confirm eligibility and team size with organisers','Register by 15 Jan 2027','Prepare a prototype and a 5-minute startup pitch']),
  'bhasha-nirman':brief('₹1 Crore total prize pool',['Bhojpuri (Text & Speech)','Braj (Text & Speech)','Bundelkhandi (Text & Speech)','Awadhi (Text & Speech)'],[
    ['Total Prize Pool','₹1,00,00,000 (₹1 Crore) across Bhojpuri, Braj, Bundelkhandi & Awadhi AI solutions']
  ],[
    ['Registration & Proposal Submission','17 Dec – 27 Dec 2026'],
    ['Stage 1 · Preliminary Screening & Shortlisting','28–31 Dec 2026'],
    ['Stage 2 · Benchmarking (ASR, TTS, MT, OCR)','4–15 Jan 2027'],
    ['Stage 3 · Data Curation & Validation','18 Jan – 5 Feb 2027'],
    ['Stage 4 · Model Training & Testing','8–18 Feb 2027'],
    ['Final Evaluation & Results','19–22 Feb 2027']
  ],[
    source('Bhasha Nirman Hackathon (BHASHINI)','https://uat-bhashini.bhashini.co.in/sahyogi/hackathon/bhasha-nirman-hackathon')
  ],
  'State-level language model & dataset challenge by UPDESCO (Govt of UP) and Digital India BHASHINI. Propose a concrete linguistic data-collection plan, consent/metadata pipeline, and ASR/TTS/MT/OCR fine-tuning roadmap for Bhojpuri, Braj, Bundelkhandi, or Awadhi focused on governance & public service delivery.',
  ['Submit registration & technical proposal before 27 Dec 2026','Include dataset licensing, native-speaker validation, and ASR/TTS/MT/OCR baseline plan','Prepare monolingual & parallel corpora curation pipeline for Stage 3']),
  'bhashini-sangath':brief('₹50 Lakh prize pool',['Multilingual Voice-First Mobile App (Sangath)','Digital Governance & Social Welfare','BHASHINI ASR, MT & TTS'],[
    ['Total Prize Pool','₹50,00,000 across winning teams']
  ],[
    ['Registration & Proposal Submission','17 Dec – 27 Dec 2026'],
    ['Stage 1 · Application & Initial Screening','28–31 Dec 2026'],
    ['Stage 2 · Prototype Development & Evaluation','4–29 Jan 2027'],
    ['Interim Evaluation & Shortlisting','1 & 3 Feb 2027'],
    ['Stage 3 · Refinement & Grand Finale','4–22 Feb 2027 (Final 19 & 22 Feb)']
  ],[
    source('Senior Citizen Digital Innovation Challenge (BHASHINI)','https://bhashini.gov.in/sahyogi/hackathon/senior-citizen-digital-innovation-challenge')
  ],
  'Design and build Sangath — a simple, voice-first multilingual mobile companion for senior citizens to discover schemes, pensions, healthcare, grievance redressal, and emergency caregiver check-ins using BHASHINI speech & translation APIs.',
  ['Submit registration & solution proposal before 27 Dec 2026','Integrate BHASHINI ASR, Machine Translation & TTS for natural regional voice navigation','Include accessible senior-friendly UX, emergency SOS flow, and caregiver check-ins']),
  'bhashini-railway-safety':brief('₹50 Lakh INR prize pool',['Railway Safety & Digital Governance','BHASHINI ASR + Speaker Diarisation (SM/GK)','Deterministic Protocol & PN Rule Engine'],[
    ['Total Prize Pool','₹50,00,000 INR + consideration for Railway pilot integration']
  ],[
    ['Registration & Proposal Submission','17 Dec – 27 Dec 2026'],
    ['Stage 1 · Application & Initial Screening','28–31 Dec 2026'],
    ['Stage 2 · Prototype Development & Evaluation','4–29 Jan 2027'],
    ['Interim Evaluation & Shortlisting','1 & 3 Feb 2027'],
    ['Stage 3 · Refinement & Grand Finale','4–22 Feb 2027 (Final 19 & 22 Feb)']
  ],[
    source('Safety Innovation Challenge (BHASHINI)','https://bhashini.gov.in/sahyogi/hackathon/safety-innovation-challenge')
  ],
  'Build an auditable decision-support layer for ~3,000 non-interlocked railway level crossings: combine BHASHINI ASR + noisy voice-logger speaker diarisation (Station Master vs Gate Keeper) + a deterministic rule engine extracting LC Gate No., Train No., UP/DN direction, and Master/Gate PNs with timestamped audio links (never auto-flagging low-confidence transcripts).',
  ['Submit registration & architecture/security proposal before 27 Dec 2026','Design SM/GK speaker diarisation + Gate–Train–Direction deterministic PN correlation engine','Keep every exception linked to timestamped audio evidence and confidence thresholds']),
  'frontier-security-2027':brief('$3,000+ total (grows with sponsors): grand prize $1,000, track winners $400 each, Best Break $400',['Break (red-team AI agents)','Defend (protect AI agents)','Agents for security','Agent supply chain (featured)'],[
    ['Grand prize','$1,000'],['Track winners','$400 each'],['Best Break','$400'],['Participation','Certificate for every submitted project']
  ],[['Kickoff','Fri 15 Jan 2027, 18:00 CET'],['Submissions close','Sun 17 Jan 2027, 12:00 CET'],['Break window','Sun 17 Jan, 12:00–16:00 CET'],['Judging','Sun 17 Jan, 16:00–18:00 CET; winners the following week']],[
    source('Luma event page','https://luma.com/december-labs?k=c')
  ],'Pick one primary track. Judging: impact 40%, technical depth 30%, code quality and docs 20%, originality 10%.',['Public GitHub repo (MIT or Apache-2.0)','README','Demo video up to 3 min','Team of 1–4, 18+']),
  'road-safety-2027':brief('₹6,00,000 total prize pool (₹2,00,000 for each of 3 themes)',['Safer speeds on rural roads and highways','Two further themes (see the brief)'],[
    ['1st prize per theme','₹1,00,000'],['2nd prize per theme','₹60,000'],['3rd prize per theme','₹40,000']
  ],[['Submission window','9 Dec 2026, 1:00 PM IST → 31 Dec 2026, 11:59 PM IST (moved from 20 Dec)'],['Results','Not stated on the listing']],[
    source('Submission guidelines (PDF)','https://d8it4huxumps7.cloudfront.net/uploads/submissions_case/6b1a6a2a00aba_online_hackathon_submission_guidelines_1.pdf')
  ],
  'Choose the theme your idea addresses most directly, define the exact problem within it, then build the solution. Prize counts per theme can vary with the quality of entries.',
  ['Upload the idea document (PDF or PPT)','Zip the full project with a README and share the Drive folder with view access','Share a 2-minute demo video on Drive with view access','Upload a pitch deck of 10 slides or fewer (PDF or PPT, max 50 MB)']),
  nightshift:brief('$5,000 in cash prizes, plus bonus prizes',['Build AI agents that run overnight','Tirion + SonarQube and Omega'],[
    ['1st place','$1,500 cash'],['2nd place','$1,000 cash'],['3rd place','$500 cash'],['Best Morning Report bonus','AirPods 5 for every team member'],['Star Omega draw','One Apple HomeView for a random participant who stars Omega']
  ],[['Hacking starts','Thu 17 Dec 2026, 12:01 AM IST'],['Submissions close','Wed 23 Dec 2026, 11:59 PM IST'],['Winners announced','Early January 2027']],[
    source('Official hackathon page','https://www.wemakedevs.org/hackathons/nightshift'),
    source('Tirion (coding agent by Sonar)','https://fandf.co/4fYVui1'),
    source('Omega (agent framework by Future AGI)','https://github.com/future-agi/omega'),
    source('WeMakeDevs Discord','https://discord.gg/wemakedevs')
  ],
  'Eligibility: working professionals only (graduated 2026 or earlier). Students cannot enter; Winter Hacks is the student alternative. Build the project with Tirion and connect SonarQube Cloud with a passing quality gate; run your agents on Omega for at least 6 hours with a log; pass the pull-the-plug test; submit a public repo, SonarQube link and a demo video of 3 minutes or less. Score: 25 Tirion/SonarQube, 25 Omega, 20 how well they work together, 20 real-team usefulness, 10 demo.',
  ['Confirm eligibility: working professional, not a current student','Register on the WeMakeDevs page with each team member’s account','Connect SonarQube Cloud and keep the quality gate green on main','Schedule a 6-hour unattended run and save the log in runs/','Record the pull-the-plug test and a ≤3-minute demo before 23 Dec 23:59 IST']),
  hackz:brief('₹1,83,000 across listed prizes',[
    'Women’s safety and digital security','Supply chain, logistics and authenticity','Environment and disaster response','FinTech and fraud prevention','Health, privacy and MedTech','Infrastructure, energy and grid security'
  ],[['First','₹75,000'],['Second','₹50,000'],['Third','₹25,000'],['Best women’s team','₹15,000'],['Track prize','₹3,000 per track × six']],
  [['Round 1 proposal','15 Dec 2026, deadline date listed'],['In-person finale','29–30 Jan 2027']],[
    source('Organizer listing on Unstop','https://unstop.com/hackathons/hackz26-computer-science-and-engineering-association-csea-ceg-anna-university-1776729')
  ],
  'Target Security/FinTech/Grid tracks with a tight architectural proposal (threat model + working prototype link) for Round 1 by Dec 15, then prepare an offline-resilient live hardware/software demo for Chennai.',
  ['Submit crisp Round 1 deck with architecture diagram by Dec 15','Include working prototype video link in Unstop PDF','Verify in-person team travel availability Jan 29–30']),
  zeai:brief('Up to ₹20 lakh in prizes and opportunities',['Junior level','Senior level','12 domains'],[
    ['Grand winner','₹10,00,000 advertised, plus a three-day internship opportunity in Malaysia'],['Domain winners','24 awards advertised. Individual values unconfirmed.']
  ],[['Registration deadline','15 Jan 2027'],['Later stages','Confirm on the event site']],[
    source('Made in India event website','https://ze-ai-mih.vercel.app/'),source('ZeAI organizer announcements','https://in.linkedin.com/company/zeaisoft')
  ],
  'Pick one of the 12 domain tracks aligned to your core AI/systems portfolio before Jan 15 registration, and confirm prize/travel breakdown directly in official rules before committing heavy finals effort.',
  ['Select Senior level & strongest domain before Jan 15','Confirm regional/finale evaluation rules with ZeAI Soft','Leverage existing reusable agent/AI backend']),
  shakti:brief('Up to ₹10 lakh bounty pool',['Nationwide database security challenge'],[
    ['Awards','Organizer determines individual awards under its published terms']
  ],[['Official event window','4–14 Dec 2026'],['Registration cutoff','12 Dec 2026'],['Submission cutoff','14 Dec 2026'],['Results scheduled','20 Dec 2026']],[
    source('IITM Pravartak organizer page','https://shaktidb.iitmpravartak.net/hackathon/')
  ],
  'High-ROI security challenge: ShaktiDB builds on PostgreSQL — focus fuzzing & manual source/protocol audits on custom extensions, parser edge cases, privilege escalation, auth bypass, and crash/memory bugs for Critical CVSS tiers (~₹60k/bug).',
  ['Register before Dec 12 and isolate testing inside official lab env','Fuzz custom ShaktiDB extensions & privilege boundaries','Submit detailed CVSS-scored reproducible PoC by Dec 14']),
  aadhaar:brief('₹19 lakh total reported by a third-party listing',['Interoperable digital wallets using Aadhaar Verifiable Credentials'],[
    ['Reported winner','₹5,00,000'],['Reported first runners-up','3 × ₹3,00,000'],['Reported second runners-up','5 × ₹1,00,000'],['Verification','All tiers are from a secondary listing. Confirm with UIDAI.']
  ],[['Reported initial cutoff','20 Dec 2026'],['Reported prototype round','24 Dec 2026–20 Jan 2027'],['Reported demo day','28 Jan 2027']],[
    source('UIDAI Innovation Sandbox','https://sandbox.uidai.gov.in/ideathonPage'),source('Third-party schedule','https://eventopia.in/event/aadhaar-vc-id-athon-2-0-2027-01-28-ipg'),source('Reported prize','https://www.thestartupopportunity.com/opportunities/idathon-aadhaar-verifiable-credentials-vc-20')
  ],
  'UIDAI explicitly prioritizes low-adoption sectors paired with **Agentic AI** and privacy-preserving verifiable consent flows; confirm exact startup/student team rules on sandbox.uidai.gov.in before Dec 20.',
  ['Confirm official dates on UIDAI Innovation Sandbox','Design privacy-first Agentic AI + selective disclosure VC flow','Avoid routine/duplicate KYC-only pitches']),
  pcbway:brief('US$8,400 in itemized cash awards, plus items and coupons',['Edge AI & IoT','Robotics','Power','Open theme','Mechanical'],[
    ['Two awards listed above the main ranks','US$1,500 each plus items'],['Second prize as labeled on the event page','US$2,000 plus items'],
    ['First prize as labeled','3 × US$800 plus items'],['Third prize','10 × US$100 plus coupons'],['Popular design and participation','See organizer for non-cash awards']
  ],[['Submission window','1 Sep 2026–24 Jan 2027'],['Review','25 Jan–25 Feb 2027'],['Results','5 Mar 2027']],[],
  'Judging weights Design & Innovation (~30%) and Practical Impact (~30%) alongside reproducibility: publish complete open-source Gerbers, BOM, schematics, firmware repo, CAD files, and crisp build photos — pairs naturally with Hackaday Prize & Tiny Tapeout.',
  ['Include complete Gerbers, BOM, schematics & firmware code','Enter Edge AI & IoT or Robotics with live demo video','Cross-document build logs for Hackaday Prize']),
  cyberpeace:brief('₹90,000 cash',['Agentic AI tools','Creator content'],[
    ['First','₹45,000'],['Second','₹30,000'],['Third','₹15,000']
  ],[['Round 1 submission','13 Dec 2026, 6 p.m. IST'],['In-person final','3 Jan 2027, IIT Madras']],[],
  'Agentic AI threat triage / cyber-defense tool fits your Hive Forensics / security skill stack cleanly; lock Round 1 PoC submission before Dec 13 6 p.m. IST for the IIT Madras finale.',
  ['Package focused DFIR / OSINT or phishing-defense agent tool','Submit clean Round 1 writeup + demo before Dec 13, 6 p.m. IST','Prepare IIT Madras in-person demo for Jan 3']),
  'tn-police':brief('₹2,25,000 across the three listed cash prizes',['Cybercrime prevention and investigation','Digital intelligence','Interactive honeypot concepts'],[
    ['First','₹1,00,000'],['Second','₹75,000'],['Third','₹50,000'],['Top ten finalists','Mementos and certificates']
  ],[['Abstract deadline','27 Dec 2026'],['Event day','29 Jan 2027']],[
    source('Registration from organizer announcement','https://bit.ly/TNPOLICEHACKATHON2026'),source('Public event listing','https://eventopia.in/event/tn-police-hackathon-2026-2027-01-29-r04')
  ],
  'Interactive Honeypot Concepts or Digital Intelligence aligns closely with Knolo/DFIR forensic agents; submit a concise abstract emphasizing law-enforcement workflow ergonomics and auditability by Dec 27.',
  ['Draft crisp 2-page abstract focused on investigator usability','Build an interactive adaptive honeypot or call/UPI scam tracer','Demonstrate explainable evidence audit trail']),
  contextcon:brief('US$10,000 in awards open across the themes',[
    'Coding agents and development lifecycle','Agentic support','Fraud detection','Marketing','Financial planning','Medical records','Two open-domain challenges'
  ],[['Grand prize','US$4,000'],['Runner-up','US$2,500'],['Third','US$1,500'],['Best shared memory','US$1,000'],['People’s choice','US$1,000']],
  [['Build opens','7 Nov 2026'],['Submission cutoff','17 Jan 2027, 11:59 p.m. PST'],['Judging','18–24 Jan 2027'],['Final demo day','To be announced']],[],
  'Built around YugabyteDB + Meko long-term context memory: solve the "retrieval quality paradox" with multi-session episodic/semantic memory across Coding Agents or Fraud Detection, targeting both Grand Prize ($4k) and Best Shared Memory ($1k).',
  ['Integrate Meko shared memory persistence end-to-end','Show before/after retrieval accuracy over long multi-session chats','Benchmark memory recall across agents before Jan 17']),
  'forge-2027':brief('₹5,00,000 total prize pool',[
    '1. Voice-first Multilingual Support (Sarvam AI)','2. Vernacular Field Sales Copilot','3. Document Intelligence for Regulated Work (Sarvam Vision)',
    '4. AI Tutor for Working Professionals','5. Cost-aware Back-office AI Agents','6. Open Innovation'
  ],[
    ['1st Prize','₹2,00,000'],['2nd Prize','₹1,50,000'],['3rd Prize','₹1,00,000'],['4th Prize','₹25,000'],['5th Prize','₹25,000']
  ],[
    ['Phase 1 · Ideation Submission','16 Dec 2026 – 29 Jan 2027, 6:00 PM–11:59 PM IST'],
    ['Phase 2 · Working Prototype + 3–5m Video + Repo','5 Feb – 14 Feb 2027, 6:00 PM–11:59 PM IST'],
    ['Grand Finale · Top 50 Live Pitch','To be announced']
  ],[
    source('HackerEarth Hackathons','https://www.hackerearth.com/challenges/hackathon/'),
    source('Team formation guide','https://help.hackerearth.com/forming-teams')
  ],
  'Every track requires real Sarvam AI usage (STT/LLM/TTS/Translation or Sarvam Vision Document AI) plus measured cost per unit/call/document, latency, and ROI unit economics. Round 1 weights Technical Feasibility (35%) + Impact (30%); Round 2 weights Working Prototype (30%) + Sarvam AI (20%).',
  ['Pick Track 1 (Voice Support) or Track 5 (Cost-aware Agents) to reuse existing voice/agent pipelines','Include compute/latency/cost-per-unit estimates & pricing model in Phase 1 before 29 Jan 2027','Ship live prototype + 3–5m demo video + GitHub repo + unit-economics brief by 14 Feb 2027']),
  'sarvam-year-end':brief('8 track winners · 8 mystery rewards',['7 New Year resolution tracks (fitness to family)','Beta Testers track (Bulbul v4 Pro early access)'],[
    ['Track winners (8 total)','1 winner per track · Mystery reward (no 1st/2nd/3rd split)']
  ],[
    ['Registration','Open now on Luma (leaderboard starts 25 Dec)'],
    ['Build Sprint','25–30 Dec 2026 (5-day online sprint)'],
    ['Submissions close','30 Dec 2026'],
    ['Winners announced','After 30 Dec on Discord & email']
  ],[
    source('Live leaderboard & tracks (Sarvam AI)','https://www.sarvam.ai/year-end-hackathon'),
    source('Register on Luma','https://luma.com/b6qvpfh5')
  ],
  'Leaderboard is 10% (90% judges). Max out all 100 leaderboard points fast: use 3 Sarvam products (Sarvam 105B, Saaras, Bulbul v4 Pro / Mayura / Document AI) in a public GitHub repo (30 pts), commit every day Dec 25–30 (15 pts), ship with live link + README (25 pts), and post 2 build updates tagging @SarvamAI & @SarvamForDevs (20 pts).',
  ['Register on Luma (luma.com/b6qvpfh5), join Discord & grab your Sarvam API key before Dec 25','Use 3 Sarvam products in a public repo and commit daily Dec 25–30','Post 2 progress updates on X/LinkedIn tagging @SarvamAI & @SarvamForDevs and submit leaderboard updates']),
  'ey-techathon':brief('₹5,00,000 cash pool + PPIs + People’s Choice Award',['Mission 1: AI for every citizen','Mission 2: AI for every worker','Mission 3: AI for every business'],[
    ['First prize','₹3,00,000'],['Second prize','₹2,00,000'],['National finalists','Possible EY pre-placement interviews + People’s Choice vote']
  ],[
    ['Round 1 · Idea Submission (PPT/PDF/Wireframes)','8 Dec 2026, 6:00 PM IST – 17 Jan 2027, 11:59 PM IST'],
    ['Round 2 · Solution Development','26 Jan 2027, 12:00 PM IST – 28 Feb 2027, 11:59 PM IST'],
    ['Round 3 · In-Person Grand Finale','15 Mar 2027, 10:00 AM – 8:00 PM IST']
  ],[
    source('Unstop registration','https://unstop.com/competitions/ey-techathon-70-ey-1839992'),
    source('Problem statements brief (ZIP)','https://d8it4huxumps7.cloudfront.net/uploads/submissions_case/6b16757cd8832_ey_techathon_7_0_problem_statements.zip'),
    source('Official event page','https://www.ey.com/en_in/techathon-7'),
    source('CIT internal interest form','https://forms.gle/jDSeKWaFVwpQ3cWh9')
  ],
  'Registered on 13 Dec 2026 (1/5). Reuse your voice-agent work (AwaazGriha, Night-Shift, Redeem on Bolna) for a multilingual Indian-language voice agent across one of the 3 EY missions, backed by original market research.',
  ['Download the Problem Statements ZIP and pick one of the 3 missions','Submit original Round 1 idea deck/wireframes/PDF before 17 Jan 2027, 11:59 PM IST','Build full working solution for Round 2 (26 Jan – 28 Feb 2027)']),
  'nest-3':brief('₹10,00,000 total prize pool + PPIs + Hyderabad Grand Finale trip',['PS-01 Safety case data quality AI','PS-02 Baseline screening data dashboard','PS-03 AI study build from digital protocol','PS-04 Clinical trial supply demand forecasting'],[
    ['Total Prize Pool','₹10,00,000 across National Finalists on assessment & merit'],['Finalists (Top 9–15)','Novartis Hyderabad trip (travel & stay covered) + PPIs + Novartis specialist mentorship'],['Build stage (Top 150)','Participation certificates for submissions by 14 Mar']
  ],[
    ['Stage 1 · Registration & 5-Slide Abstract (PDF/PPTX)','15 Dec 2026 – 24 Jan 2027, 11:59 PM IST'],
    ['Stage 2 · Build Sprint (Top 150, 3 scored attempts)','15 Feb – 14 Mar 2027 (Finalists named 29 Mar)'],
    ['Stage 3 · Mentorship & Pitch Prep','5–18 Apr 2027'],
    ['Stage 4 · Grand Finale (Novartis Hyderabad)','19–21 May 2027 (Tentative)']
  ],[
    source('NEST 3.0 official page (Hack2skill)','https://hack2skill.com/event/nest3/'),
    source('Registration portal','https://hack2skill.com/event/nest3/registration')
  ],
  'Pick one or more of the 4 Novartis drug-development problem statements and submit a separate 5-slide abstract deck (approach, model choice, training/eval, results, challenges) by 24 Jan 2027. Note: a faculty mentor is required from the Build stage onward.',
  ['Register a 1–4 student team (pre-final/final year) before 24 Jan 2027, 23:59 IST','Submit a crisp 5-slide PDF/PPTX abstract for each chosen problem statement','Line up a faculty mentor for Stage 2 Build (15 Feb – 14 Mar 2027)']),
  'opencode-2026':brief('₹80,000 total prize pool (₹60k cash + ₹20k merch)',['Web (React/Node/Spring)','App (Flutter/Kotlin)','Design (Figma)','AI/ML (PyTorch/LLaMA)','Cybersecurity','Game Dev (Unity)','Blockchain'],[
    ['OpenCode Leaderboard (Dec 2w + Jan 3w)','₹30,000 cash (₹10k Dec + ₹20k Jan) + Certificate'],['Sub-Events (Script Wars, CC Wing, Brand Rebrand, Data Blitz, Zokei Jam)','₹30,000 cash + Certificate'],['Merchandise','₹20,000 worth T-shirts, sticker sheets + Participation Certificate']
  ],[
    ['December 2-Week Winners cutoff','27 Dec 2026, 11:00 AM IST'],
    ['Registration Deadline (Unstop + GeekHaven Portal)','16 Jan 2027, 11:00 PM IST'],
    ['January 3-Week Winners cutoff','17 Jan 2027, 11:00 AM IST']
  ],[
    source('Official listing (Unstop)','https://unstop.com/college-fests/opencode-indian-institute-of-information-technology-iiit-allahabad-547145'),
    source('OpenCode Leaderboard Portal','https://events.geekhaven.in/'),
    source('Official Discord Server','https://discord.gg/ACV3bKvXqj'),
    source('Participant Rulebook (PDF)','https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/5d6de291-9eaa-4882-acfc-08a1a94fd315.pdf')
  ],
  'Already registered on 16 Dec 2026 (individual participation only). Make sure you are also registered on events.geekhaven.in and in the Discord so your GitHub PRs count toward the Dec 27 (₹10k) and Jan 17 (₹20k) leaderboard cutoffs.',
  ['Verify registration on events.geekhaven.in and join the official Discord','Claim issues and submit clean GitHub PRs before Dec 27, 11 AM IST (Dec cutoff)','Continue PRs and sub-events (Script Wars, Data Blitz) through Jan 17, 11 AM IST']),
  'zoho-dev':brief('US$1,000 prizes + merchandise',[
    'Extensions','SalesIQ Zobot','Cliq','Catalyst','CRM Developer','IoT','Creator','Vertical Studio (new)','Zia Agents (new)'
  ],[
    ['Top 3 overall','Prizes worth US$1,000 plus Zoho Developer Community merchandise'],
    ['Top 2 in each category','Zoho Developer Community merchandise'],
    ['Winning projects','Video featured on Zoho’s YouTube channel'],
    ['Every valid submission before the deadline','Certificate of participation']
  ],[['Registration','10 Dec 2026 – 3 Jan 2027'],['Development and submission','4–31 Jan 2027 (Zoho One test account issued 4 Jan)'],['Evaluation and results','From 1 Feb 2027']],[
    source('Official page and registration','https://community.zoho.com/developer/hackathon/2026/'),
    source('Terms and conditions','https://community.zoho.com/developer/hackathon/2026/terms.html'),
    source('Questions','mailto:zdc@zohocorp.com')
  ],
  'Pick one category you can finish and build it only inside the Zoho One test account (work done elsewhere is not evaluated). Judges score problem fit, compulsory sample data, a recorded demo, a product flow diagram, UI/UX and completion, so ship a working MVP with all of those rather than extra features. Zia Agents and Vertical Studio are new this year, so fewer entries are likely there.',
  ['Register before 3 Jan (individual or team of up to 3; teams cannot change later)','Build only in the Zoho One test account from 4 Jan and keep a copy of the work, because the account is deleted after the deadline','Submit by 31 Jan with sample data, demo video and flow diagram; late submissions are not accepted']),
  'greenscape-geoai':brief('US$3,000 cash + compute support',['GeoAI / LULC Vegetation Segmentation','RGB Drone Imagery → Vectorized Polygons'],[
    ['First Place','US$2,000'],['Second Place','US$600'],['Third Place','US$400'],['Compute Support','Allocated upon request after selection']
  ],[
    ['Applications open','15 Dec 2026'],
    ['Application deadline','25 Dec 2026'],
    ['Notification of selected participants','28 Dec 2026'],
    ['Onboarding & 1st Technical Mentorship','29 Dec 2026'],
    ['Model development period','29 Dec 2026 – 15 Jan 2027'],
    ['2nd Technical Mentorship','11 Jan 2027'],
    ['Model submission deadline','15 Jan 2027']
  ],[
    source('Challenge page','https://data-science-nigeria.github.io/DSN-GeoAI-Challenge/'),
    source('Apply here','https://bit.ly/DSNGEOAIChallange')
  ],
  'Evaluated on mIoU (Mean Jaccard), per-class IoU (tall vegetation & grassland), F1/Dice, polygon metrics (fAIr: precision, recall, F1, avg vertices), location adaptability, Tesla EC2 GPU deployability, and latency. Host model, weights, training scripts, and docs in a private Hugging Face repo with organizer access.',
  ['Apply before 25 Dec 2026 (solo or team of up to 5)','Use Python + pretrained models on free-licensed RGB drone datasets with vectorized polygon output','Ensure deployment works cleanly on Tesla EC2 GPU','Submit private Hugging Face repo link + technical docs by 15 Jan 2027']),
  'callin-io-jan-2027':brief('US$1,000 cash + US$1,500+ Callin.io credits + hiring interview chance',['Testing and simulation','Natural conversation','Safe actions','Handoff to a person','Open track'],[
    ['1st Place','$1,000 cash + Callin.io credits + gadgets + hiring interview chance'],['2nd Place','$1,000 in Callin.io credits'],['3rd Place','$500 in Callin.io credits']
  ],[
    ['Registration closes','7 Jan 2027, 23:59 CET (Rome time)'],
    ['Kick-off & API keys','8 Jan 2027, 18:00 CET'],
    ['Optional mentor check-in','9 Jan 2027, 17:00 CET'],
    ['Project submission','10 Jan 2027, 18:00 CET'],
    ['Demos & Awards','10 Jan 2027, 18:30–20:00 CET']
  ],[
    source('Callin.io Hackathon page','https://callin.io/hackathon'),
    source('Developer docs','https://callin.io/developers'),
    source('Examples on GitHub','https://github.com/Callin-io/callin-agents'),
    source('API reference','https://support.callin.io/api-reference/introduction')
  ],
  'Judged on reliability on real calls (30%), technical quality & use of Callin.io API/MCP/SDKs (25%), usefulness (20%), demo completeness (15%), originality (10%). Agent must state it is an AI and only place test calls to consenting numbers.',
  ['Register before 7 Jan 2027, 23:59 CET (solo or up to 4 members)','Read Callin.io docs & github.com/Callin-io/callin-agents before kick-off','Ship repo + ≤3 min demo video + 1-page summary + testable phone number by 10 Jan, 18:00 CET']),
  'mdc-speaking-fast-slow':brief('US$10,000 cash',['Speech Rate Conversion (~1.7x slower)','Speaker Identity & Natural Prosody'],[
    ['1st Place','$5,000'],['2nd Place','$3,000'],['3rd Place','$2,000']
  ],[
    ['Competition End Date','19 Jan 2027, 23:59 UTC (select final submission before deadline)']
  ],[
    source('Competition home','https://competitions.mozilladatacollective.com/competitions/6/speaking-fast-and-slow/page/17/'),
    source('Problem description','https://competitions.mozilladatacollective.com/competitions/6/speaking-fast-and-slow/page/18/'),
    source('Official rules','https://competitions.mozilladatacollective.com/competitions/6/speaking-fast-and-slow/rules/'),
    source('Leaderboard','https://competitions.mozilladatacollective.com/competitions/6/speaking-fast-and-slow/leaderboard/')
  ],
  'Leaderboard ranks by speaker similarity + naturalness; finalists are judged by listening on naturalness, clarity, voice match, and suitability for language learners. Only publicly available weights run locally are allowed (no third-party hosted APIs); any external dataset must be published on MDC before Jan 19.',
  ['Click Compete! and download the 1,000-sentence dev/test data','Build a local-only speech rate conversion pipeline (~1.7x duration)','Ensure any external dataset used is uploaded/published on MDC','Select final submission checkbox before 19 Jan 2027, 23:59 UTC']),
  'frontieror-2027':brief('US$21,000 cash + MIT seminar talk invite (top 3)',['Main track (OSS sandbox: 2 vCPU / 4 GB RAM, network off)','Self-hosted track (own infra, any solver)','6 categories · 5 formulations'],[
    ['1st Place (Main track)','$10,000'],['2nd Place (Main track)','$5,000'],['3rd–6th Merit Awards (Main track)','4 × $1,500'],['Special Awards','Best New Problem / Instance & Best Write-Up'],['Top 3 Overall','Invited talk at an MIT seminar']
  ],[
    ['Registration & team lock','27 Dec 2026, 23:59 EST'],
    ['Stage 1 · Round 1 (10 problems)','4–8 Jan 2027 (Mon 00:00 – Fri 23:59 EST)'],
    ['Stage 1 · Round 2 (10 problems)','11–15 Jan 2027'],
    ['Stage 1 · Round 3 (10 problems)','18–22 Jan 2027'],
    ['Stage 1 · Round 4 (10 problems)','25–29 Jan 2027'],
    ['Stage 2 · Autonomous Final','8–14 Feb 2027 (detailed rules 1 Feb)']
  ],[
    source('FrontierOR Challenge','https://frontieror-challenge.com/'),
    source('Getting started','https://frontieror-challenge.com/getting-started'),
    source('Submission format docs','https://frontieror-challenge.com/docs/main/submission-format'),
    source('Problems','https://frontieror-challenge.com/problems')
  ],
  'Stage 1 (4 weekly rounds, max 5 submissions/round, 1/day Mon–Fri EST) allows manual edits to agent-generated code; Stage 2 (Feb 8–14) requires fully autonomous execution on unseen problems. Pick Main track (open-source solvers only) to compete for the $21,000 prize pool.',
  ['Register & lock team/track before 27 Dec 2026, 23:59 EST','Read submission format docs & test a practice problem before Jan 4','Submit up to 1/day Mon–Fri EST across Rounds 1–4 (Jan 4–29)']),
  'clickhouse-goodwork-2027':brief('4 AWS Summit trips (or $5,000 each) + $8,000+ cash & bonus prizes',['Health & care','Education','Climate & environment','Food & agriculture','Public services','Disaster response & safety'],[
    ['Grand Prize (4 regions: NAMER, LATAM, EMEA, APAC)','Paid trip for up to 4 teammates to an AWS Summit + ClickHouse booth demo (or $5,000 cash)'],
    ['Overall 2nd & 3rd','$2,500 (2nd) · $1,500 (3rd)'],
    ['Bonus Tracks','$1,000 Best Postgres · $1,000 Best LibreChat · $1,000 Best ClickStack'],
    ['Community Awards','$500 Best first-time builder · 5 × $100 Most Valuable Feedback · 10 swag boxes']
  ],[
    ['Applications & rolling approvals','Dec 2026 – Jan 2027 (up to 72h; apply early for AWS credits)'],
    ['Kickoff livestream & build start','4 Jan 2027'],
    ['Submissions close','5 Feb 2027 (public GitHub repo + demo video + write-up)'],
    ['Judging (2 rounds)','6–19 Feb 2027'],
    ['Winners announced','Week of 22 Feb 2027']
  ],[
    source('Data for Good Work site','https://globalhackathon.clickhouse.com/'),
    source('Apply on Cerebral Valley','https://cerebralvalley.ai/events/~/e/goodwork-hackathon')
  ],
  'Every project must use ClickHouse + AWS + Langfuse (+ any LLM) for real non-tech end users (dev tools, coding assistants, and generic chatbots are out of scope). India competes in APAC. Need a current ClickHouse, AWS, or Langfuse account ID to apply.',
  ['Apply on Cerebral Valley with your AWS/ClickHouse/Langfuse account ID before Jan 4','Claim AWS credits upon approval (<72h)','Pick a concrete non-tech user problem and optionally stack Postgres/LibreChat/ClickStack bonus tracks','Submit public repo, demo video, write-up, and feedback form by 5 Feb 2027']),
  'retro-open-s1':brief('US$9,500 cash + Top 10 sponsorship package',['Live Algorithmic Paper Trading (Python)','Stocks, ETFs, Options & Crypto ($100k Alpaca paper)'],[
    ['1st Place','$5,000 cash'],['2nd Place','$3,000 cash'],['3rd Place','$1,500 cash'],['Top 10','Sponsorship package (Susquehanna, Alpaca, Jane Street)']
  ],[
    ['Waitlist open','Now (Dec 2026)'],
    ['Live trading Season 1','1 Feb – 1 Mar 2027']
  ],[
    source('The Retro Open','https://retrotrading.app/'),
    source('Retro docs','https://retrotrading.app/docs'),
    source('Full rules','https://retrotrading.app/open/rules/')
  ],
  'One Python file hosted by Retro and executed at the bell in one Alpaca paper account ($100k starting balance, no manual trades). Biggest gain by Mar 1 wins, subject to the consistency rule: no single day can account for >50% of total profit.',
  ['Join the waitlist on retrotrading.app and read the docs','Backtest and dry-run Python trading algorithm before Feb 1, 2027','Monitor daily drawdown/profit share so no single day exceeds 50% of profit']),
  'future-agi-hacks':brief('US$5,000 cash prize pool',[
    '01 Real business problems','02 Engineering at enterprise scale','03 Hiring and people',
    '04 Customer support & experience','05 Research & knowledge work','06 Open innovation'
  ],[
    ['Total Cash Prize Pool','$5,000 cash']
  ],[
    ['Registrations','14–31 Dec 2026, 11:59 PM IST'],
    ['Build & project submission','15 Dec 2026 – 7 Jan 2027, 11:59 PM IST'],
    ['Round 1 · Mentoring & elimination','9–10 Jan 2027'],
    ['Final round · Judging & winners','16 Jan 2027']
  ],[
    source('Future AGI Hacks (Spaces)','https://spaces.geekroom.co.in/hackathons/future-agi-hacks'),
    source('Participant Guide (PDF)','https://spaces.geekroom.co.in/images/programs/future-agi-hacks/participant-guide.pdf'),
    source('Future AGI Docs','https://docs.futureagi.com/'),
    source('Future AGI GitHub','https://github.com/future-agi/future-agi')
  ],
  'Must use Future AGI (Simulate, Evaluate, Guard, Observe, Optimize) to measurably reduce agent hallucinations and prove reliability. Pick one of the 6 enterprise/agent problem statements and show before/after eval scores.',
  ['Register on Geek Room Spaces before 31 Dec 2026, 11:59 PM IST (solo or up to 4)','Read the participant guide PDF & instrument your agent with Future AGI evals/guards','Submit project before 7 Jan 2027, 11:59 PM IST for Round 1 mentoring (9–10 Jan)']),
  'graft-hacks':brief('US$1,000 prize pool + certificates',['AI Agents & MCP Hosting','Polyglot Apps (Python/.NET/Java/Node/Go/C++)','Modular Systems (Zero Glue Code)'],[
    ['Prize Pool','$1,000 shared by winning teams'],['Working Submissions','Certificates for every team that submits a working project']
  ],[
    ['Registrations','15 Dec 2026 – 15 Jan 2027, 11:59 PM IST'],
    ['Build phase & submission','15–31 Jan 2027, 11:59 PM IST'],
    ['Round 1 · Mentoring & elimination','20 Feb 2027'],
    ['Final round · Live demo & winners','27 Feb 2027']
  ],[
    source('Graft Hacks (Spaces)','https://spaces.geekroom.co.in/hackathons/graft-hacks'),
    source('Graftcode','https://graftcode.com/'),
    source('Graftcode GitHub','https://github.com/grft-dev'),
    source('Graftcode Discord','https://discord.gg/2tWb3BAE36')
  ],
  'Projects must use Graftcode (./gg gateway + strongly typed generated grafts across services/languages, or built-in MCP hosting) to eliminate REST/gRPC/DTO glue code. Combine Python, Node.js, Go, Java, .NET, or C++ modules cleanly.',
  ['Register on Geek Room Spaces before 15 Jan 2027, 11:59 PM IST (solo or up to 4)','Try Graftcode gateway & MCP hosting ahead of Jan 15 kickoff','Submit working polyglot/agent project before 31 Jan 2027, 11:59 PM IST']),
  'mathworks-gsc-2026':brief('US$5,000 cash + certificates & LinkedIn recommendations',['Autonomous vehicles','Robotics','Drones','Sustainability & renewable energy','Wireless communication'],[
    ['First Place','$2,000 USD'],['Second Place','$1,500 USD'],['Regional Winners (APAC, AMER, EMEA)','$500 USD each (global winners excluded)'],['Eligible Entries','Completion certificate + LinkedIn recommendation']
  ],[
    ['Registration deadline','5 Mar 2027'],
    ['Submission deadline','5 Mar 2027 (GitHub repo + 3–5 min video)'],
    ['Winners announced','20 Apr 2027']
  ],[
    source('MathWorks Global Student Challenge','https://www.mathworks.com/academia/student-competitions/global-student-challenge.html')
  ],
  'Judged on a 100-point scale: Depth of solution (20), Generative AI usage (20), Real-world applicability (15), Novelty (15), Code/models/docs quality (15), Video creativity (15). Use MATLAB & Simulink (or Simulink Online) plus Gen AI tools (MATLAB/Simulink Copilot, Agentic Toolkit, Claude Code, Codex, etc.) and document AI usage in README.',
  ['Pick a curated Challenge Project and register on the official MathWorks page before 5 Mar 2027','Build & validate in MATLAB/Simulink with documented Gen AI workflow in a public GitHub repo','Record a 3–5 min video showing Simulink + Gen AI usage with #GlobalStudentChallenge2026 and submit by 5 Mar 2027'])
};

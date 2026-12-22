export const hiringTrackerMeta = {
  title: 'Yearly Hiring Hackathons & Student Programs (India)',
  subtitle: '84 recurring company hackathons, diversity cohorts, and skill-building competitions in India — split into hiring-oriented opportunities (internships, PPOs, interviews) and resume/network builders.',
  lastUpdated: '12 December 2026',
  curator: 'Nayan Jindal (NSUT || Upcoming intern@Amazon || Prev intern@Microsoft)',
  links: [
    {label: 'Hackathon Directory (Notion)', url: 'https://app.notion.com/42a09f3bcb3a8009b98cca7f410e50bb?pvs=21'},
    {label: 'LinkedIn', url: 'https://www.linkedin.com/in/nayan-jindal/'},
    {label: 'X (Twitter)', url: 'https://x.com/jindal_nayanx'},
    {label: 'Linktree', url: 'https://linktr.ee/jindal_nayan'}
  ],
  howToUse: [
    'Browse all available hackathons across Tech / Non-Tech / Core.',
    'Switch to Opportunity to find hiring-oriented opportunities (Internship / PPO / FTE / Interviews).',
    'Use General to explore other competitions not directly tied to hiring (great for resume, skills & network).',
    'Always verify the latest details using the official company website.',
    'Graduating Batch is according to next year timeline; expected month-dates are subject to change.',
    '2031/2032 batch eligibility: check the official website for 5-year courses.',
    'Use the Status & Notes columns to track your personal applications locally.'
  ]
};

export const hiringCategories = [
  'Big Tech',
  'Banking and Finance',
  'Indian Startups and Product Companies',
  'IT Services and Consulting',
  'Retail, Industry and Case Competitions',
  'Resume, Skills & Network'
];

const item = (num, title, category, group, domain, oppTypes, womenOnly = false) => ({
  id: 'hiring-' + num,
  num,
  title,
  category,
  group, // 'opportunity' | 'general'
  domain, // 'Tech' | 'Non-Tech' | 'Core'
  oppTypes, // e.g. ['Internship', 'PPO', 'Interview'] or ['General']
  womenOnly
});

export const hiringHackathons = [
  // Big Tech (1-11)
  item(1, 'Amazon HackOn', 'Big Tech', 'opportunity', 'Tech', ['Internship', 'PPO', 'Interview']),
  item(2, 'Amazon ML Challenge', 'Big Tech', 'opportunity', 'Tech', ['Internship', 'PPO', 'Interview']),
  item(3, 'Amazon WoW (Women)', 'Big Tech', 'opportunity', 'Tech', ['Internship', 'PPO', 'Interview'], true),
  item(4, 'Adobe GenSolve', 'Big Tech', 'opportunity', 'Tech', ['Internship', 'PPO', 'Interview']),
  item(5, 'Adobe University Hackathon', 'Big Tech', 'opportunity', 'Tech', ['Internship', 'PPO', 'Interview']),
  item(6, 'Code with Cisco', 'Big Tech', 'opportunity', 'Tech', ['Internship', 'PPO', 'Interview']),
  item(7, 'Cisco Ideathon', 'Big Tech', 'opportunity', 'Tech', ['Internship', 'PPO', 'Interview']),
  item(8, 'Cisco Women Internship Program (Women)', 'Big Tech', 'opportunity', 'Tech', ['Internship', 'Interview'], true),
  item(9, 'Google Girl Hackathon (Women)', 'Big Tech', 'opportunity', 'Tech', ['Internship', 'Interview'], true),
  item(10, 'Google WE Talent Sprint (Women)', 'Big Tech', 'opportunity', 'Tech', ['Internship', 'Interview'], true),
  item(11, 'LinkedIn CoachIn (Women)', 'Big Tech', 'opportunity', 'Tech', ['Internship', 'Interview'], true),

  // Banking and Finance (12-24)
  item(12, 'Goldman Sachs India Hackathon', 'Banking and Finance', 'opportunity', 'Tech', ['Internship', 'PPO', 'Interview']),
  item(13, 'JPMC Code for Good', 'Banking and Finance', 'opportunity', 'Tech', ['Internship', 'PPO', 'FTE']),
  item(14, 'Morgan Stanley Code to Give', 'Banking and Finance', 'opportunity', 'Tech', ['Internship', 'PPO', 'Interview']),
  item(15, 'Barclays Hack-O-Hire', 'Banking and Finance', 'opportunity', 'Tech', ['Internship', 'FTE', 'Interview']),
  item(16, 'AMEX Codestreet', 'Banking and Finance', 'opportunity', 'Tech', ['Internship', 'PPO', 'Interview']),
  item(17, 'AMEX Campus Challenge, Product Track', 'Banking and Finance', 'opportunity', 'Non-Tech', ['Internship', 'PPO', 'Interview']),
  item(18, 'AMEX Campus Challenge, Strategy Track', 'Banking and Finance', 'opportunity', 'Non-Tech', ['Internship', 'PPO', 'Interview']),
  item(19, 'AMEX Makeathon', 'Banking and Finance', 'opportunity', 'Tech', ['Internship', 'PPO', 'Interview']),
  item(20, 'BNY Code Divas (Women)', 'Banking and Finance', 'opportunity', 'Tech', ['Internship', 'FTE', 'Interview'], true),
  item(21, 'DESIS Ascend Educare (Women)', 'Banking and Finance', 'opportunity', 'Tech', ['Internship', 'Interview'], true),
  item(22, 'Société Générale Brainwaves', 'Banking and Finance', 'opportunity', 'Tech', ['Internship', 'PPO', 'Interview']),
  item(23, 'NatWest Code for Purpose', 'Banking and Finance', 'opportunity', 'Tech', ['Internship', 'PPO', 'Interview']),
  item(24, 'Bajaj Finserv HackRx', 'Banking and Finance', 'opportunity', 'Tech', ['Internship', 'PPO', 'Interview']),

  // Indian Startups and Product Companies (25-35)
  item(25, 'Flipkart GRiD', 'Indian Startups and Product Companies', 'opportunity', 'Tech', ['Internship', 'PPO', 'FTE']),
  item(26, 'Flipkart GridLock', 'Indian Startups and Product Companies', 'opportunity', 'Tech', ['Internship', 'PPO', 'Interview']),
  item(27, 'Flipkart Girls Wanna Code (Women)', 'Indian Startups and Product Companies', 'opportunity', 'Tech', ['Internship', 'PPO', 'Interview'], true),
  item(28, 'Meesho Dice Challenge', 'Indian Startups and Product Companies', 'opportunity', 'Tech', ['Internship', 'PPO', 'Interview']),
  item(29, 'Meesho Scripted by Her (Women)', 'Indian Startups and Product Companies', 'opportunity', 'Tech', ['Internship', 'PPO', 'Interview'], true),
  item(30, 'Myntra HackerRamp', 'Indian Startups and Product Companies', 'opportunity', 'Tech', ['Internship', 'PPO', 'Interview']),
  item(31, 'Myntra WeForShe (Women)', 'Indian Startups and Product Companies', 'opportunity', 'Tech', ['Internship', 'PPO', 'Interview'], true),
  item(32, 'Myntra RampUp', 'Indian Startups and Product Companies', 'opportunity', 'Tech', ['Internship', 'PPO', 'Interview']),
  item(33, 'Razorpay AI Buildathon', 'Indian Startups and Product Companies', 'opportunity', 'Tech', ['Internship', 'FTE', 'Interview']),
  item(34, 'CRED x CodeChef Contest', 'Indian Startups and Product Companies', 'opportunity', 'Tech', ['Internship', 'FTE', 'Interview']),
  item(35, 'Juspay Hiring Challenge', 'Indian Startups and Product Companies', 'opportunity', 'Tech', ['Internship', 'FTE', 'Interview']),

  // IT Services and Consulting (36-44)
  item(36, 'TCS CodeVita', 'IT Services and Consulting', 'opportunity', 'Tech', ['FTE', 'Interview']),
  item(37, 'TCS HackQuest', 'IT Services and Consulting', 'opportunity', 'Tech', ['FTE', 'Interview']),
  item(38, 'HackWithInfy', 'IT Services and Consulting', 'opportunity', 'Tech', ['FTE', 'Interview']),
  item(39, 'Infosys InStep', 'IT Services and Consulting', 'opportunity', 'Tech', ['Internship', 'PPO']),
  item(40, 'Infosys InfyTQ', 'IT Services and Consulting', 'opportunity', 'Tech', ['FTE', 'Interview']),
  item(41, 'EY Techathon', 'IT Services and Consulting', 'opportunity', 'Non-Tech', ['Internship', 'PPO', 'Interview']),
  item(42, 'Accenture Innovation Challenge', 'IT Services and Consulting', 'opportunity', 'Tech', ['Internship', 'PPO', 'Interview']),
  item(43, 'Capgemini Tech Challenge', 'IT Services and Consulting', 'opportunity', 'Tech', ['FTE', 'Interview']),
  item(44, 'TechGig Code Gladiators', 'IT Services and Consulting', 'opportunity', 'Tech', ['FTE', 'Interview']),

  // Retail, Industry and Case Competitions (45-53)
  item(45, 'Walmart Sparkathon', 'Retail, Industry and Case Competitions', 'opportunity', 'Tech', ['Internship', 'PPO', 'FTE']),
  item(46, 'Walmart CodeHers (Women)', 'Retail, Industry and Case Competitions', 'opportunity', 'Tech', ['Internship', 'PPO', 'FTE'], true),
  item(47, 'Uber HackTag (Women)', 'Retail, Industry and Case Competitions', 'opportunity', 'Tech', ['Internship', 'PPO', 'Interview'], true),
  item(48, 'Optum Stratethon', 'Retail, Industry and Case Competitions', 'opportunity', 'Tech', ['Internship', 'PPO', 'Interview']),
  item(49, 'Mahindra Techathon', 'Retail, Industry and Case Competitions', 'opportunity', 'Core', ['Internship', 'PPO', 'Interview']),
  item(50, 'L&T Techgium', 'Retail, Industry and Case Competitions', 'opportunity', 'Core', ['Internship', 'PPO', 'Interview']),
  item(51, 'Tata Imagination Challenge', 'Retail, Industry and Case Competitions', 'opportunity', 'Non-Tech', ['Internship', 'PPO', 'Interview']),
  item(52, 'ITC Interrobang', 'Retail, Industry and Case Competitions', 'opportunity', 'Non-Tech', ['Internship', 'PPO', 'Interview']),
  item(53, 'HUL L.I.M.E.', 'Retail, Industry and Case Competitions', 'opportunity', 'Non-Tech', ['Internship', 'PPO', 'Interview']),

  // Great for Your Resume, Skills and Network (54-72)
  item(54, 'Google Summer of Code', 'Resume, Skills & Network', 'general', 'Tech', ['General']),
  item(55, 'Google Solution Challenge', 'Resume, Skills & Network', 'general', 'Tech', ['General']),
  item(56, 'Google Gen AI Exchange Hackathon', 'Resume, Skills & Network', 'general', 'Tech', ['General']),
  item(57, 'Google Big Code', 'Resume, Skills & Network', 'general', 'Tech', ['General']),
  item(58, 'Microsoft Imagine Cup', 'Resume, Skills & Network', 'general', 'Tech', ['General']),
  item(59, 'Meta Hacker Cup', 'Resume, Skills & Network', 'general', 'Tech', ['General']),
  item(60, 'Amazon ML Summer School', 'Resume, Skills & Network', 'general', 'Tech', ['General']),
  item(61, 'Amazon AFE', 'Resume, Skills & Network', 'general', 'Tech', ['General']),
  item(62, 'IBM Hack Challenge', 'Resume, Skills & Network', 'general', 'Tech', ['General']),
  item(63, 'Shell . ai Hackathon', 'Resume, Skills & Network', 'general', 'Core', ['General']),
  item(64, 'Tata Crucible Hackathon', 'Resume, Skills & Network', 'general', 'Tech', ['General']),
  item(65, 'Hero Campus Challenge', 'Resume, Skills & Network', 'general', 'Core', ['General']),
  item(66, 'Smart India Hackathon', 'Resume, Skills & Network', 'general', 'Tech', ['General']),
  item(67, 'ET AI Hackathon', 'Resume, Skills & Network', 'general', 'Tech', ['General']),
  item(68, 'Build For AI Hackathon', 'Resume, Skills & Network', 'general', 'Tech', ['General']),
  item(69, 'BrAINWARS', 'Resume, Skills & Network', 'general', 'Tech', ['General']),
  item(70, 'HackCellence', 'Resume, Skills & Network', 'general', 'Tech', ['General']),
  item(71, 'Moves 2026', 'Resume, Skills & Network', 'general', 'Tech', ['General']),
  item(72, 'N.Ex.T', 'Resume, Skills & Network', 'general', 'Tech', ['General']),

  // Additional college hiring challenges (73-84)
  item(73, 'Futureforce Accelerator Program', 'Big Tech', 'opportunity', 'Tech', ['Internship', 'PPO', 'Interview']),
  item(74, 'Futureforce AI Challenge', 'Big Tech', 'opportunity', 'Tech', ['Internship', 'PPO', 'Interview']),
  item(75, 'Futureforce WIT (Closed)', 'Big Tech', 'opportunity', 'Tech', ['Internship', 'Interview'], true),
  item(76, 'Siemens CodeConnect', 'Retail, Industry and Case Competitions', 'opportunity', 'Tech', ['Internship', 'FTE', 'Interview']),
  item(77, 'Tata Crucible Campus Quiz', 'Resume, Skills & Network', 'general', 'Non-Tech', ['General']),
  item(78, 'TBO Voyagehack', 'Indian Startups and Product Companies', 'opportunity', 'Tech', ['Internship', 'FTE', 'Interview']),
  item(79, 'TechM Code', 'IT Services and Consulting', 'opportunity', 'Tech', ['FTE', 'Interview']),
  item(80, 'Texas WiSH', 'Retail, Industry and Case Competitions', 'opportunity', 'Core', ['Internship', 'PPO', 'Interview'], true),
  item(81, 'Uber SHE++', 'Retail, Industry and Case Competitions', 'opportunity', 'Tech', ['Internship', 'Interview'], true),
  item(82, 'Walmart Sparkplug', 'Retail, Industry and Case Competitions', 'opportunity', 'Tech', ['Internship', 'PPO', 'Interview']),
  item(83, 'ZS Campus Beats Case Challenge', 'IT Services and Consulting', 'opportunity', 'Non-Tech', ['Internship', 'PPO', 'Interview']),
  item(84, 'ZS Campus Beats Tech Challenge', 'IT Services and Consulting', 'opportunity', 'Tech', ['Internship', 'PPO', 'Interview'])
];

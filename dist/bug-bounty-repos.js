const BOUNTY_REPOS_STATE_KEY = 'dayboard-bounty-repos-v1';

export const bountyRepoCategories = [
  'Checklists & Methodologies',
  'Dorks, OSINT & Recon',
  'Payloads, WAF & XSS',
  'Wordlists & Fuzzing Patterns',
  'AI Red-Team & Scanners',
  'AppSec, Scanners & Red-Team Suites',
  'Proviesec Toolkit',
  'Bug Bounty One-Liners',
];

export const bugBountyRepos = [
  // Checklists & Methodologies
  {
    id: 'galaxy-checklist',
    num: 1,
    repo: '0xmaximus/Galaxy-Bugbounty-Checklist',
    url: 'https://github.com/0xmaximus/Galaxy-Bugbounty-Checklist',
    category: 'Checklists & Methodologies',
    purpose: 'Step-by-step bug bounty and penetration testing checklists covering recon, OWASP classes, and exploit verification.',
    useWhen: 'Before starting any new web or API target.',
  },
  {
    id: 'hacktricks',
    num: 4,
    repo: 'HackTricks-wiki/hacktricks',
    url: 'https://github.com/HackTricks-wiki/hacktricks',
    category: 'Checklists & Methodologies',
    purpose: 'Encyclopedic offensive security wiki for web, cloud, API, mobile, and post-exploitation methodologies.',
    useWhen: 'Looking up obscure protocol quirks or escalation paths.',
  },
  {
    id: 'pentesting-everything',
    num: 15,
    repo: 'm14r41/PentestingEverything',
    url: 'https://github.com/m14r41/PentestingEverything',
    category: 'Checklists & Methodologies',
    purpose: 'End-to-end VAPT & AppSec playbook covering web, mobile, API, thick client, source review, and DevSecOps.',
    useWhen: 'Planning full-scope multi-surface engagements.',
  },
  {
    id: 'web-app-pentest-checklist',
    num: 20,
    repo: 'Hari-prasaanth/Web-App-Pentest-Checklist',
    url: 'https://github.com/Hari-prasaanth/Web-App-Pentest-Checklist',
    category: 'Checklists & Methodologies',
    purpose: 'OWASP-aligned web application testing checklist with 500+ concrete manual and automated test cases.',
    useWhen: 'Auditing auth, session, access control, and business logic.',
  },
  {
    id: 'awesome-bug-bounty',
    num: 21,
    repo: 'djadmin/awesome-bug-bounty',
    url: 'https://github.com/djadmin/awesome-bug-bounty',
    category: 'Checklists & Methodologies',
    purpose: 'Curated directory of disclosure programs, reference write-ups, tooling, and community bug bounty guides.',
    useWhen: 'Discovering classic write-ups and platform policies.',
  },
  {
    id: 'vulnerability-checklist',
    num: 22,
    repo: 'Az0x7/vulnerability-Checklist',
    url: 'https://github.com/Az0x7/vulnerability-Checklist',
    category: 'Checklists & Methodologies',
    purpose: 'Field-tested web and API vulnerability checklists distilled from disclosed bug bounty write-ups and researcher tips.',
    useWhen: 'Running fast per-bug-class checks during live hunts.',
  },
  {
    id: 'nahamsec-beginner',
    num: 23,
    repo: 'nahamsec/Resources-for-Beginner-Bug-Bounty-Hunters',
    url: 'https://github.com/nahamsec/Resources-for-Beginner-Bug-Bounty-Hunters',
    category: 'Checklists & Methodologies',
    purpose: 'Structured bug bounty onboarding guide covering HTTP fundamentals, proxy setup, recon workflows, and report writing.',
    useWhen: 'Refreshing fundamentals or mentoring teammates.',
  },
  {
    id: 'all-about-bug-bounty',
    num: 24,
    repo: 'daffainfo/AllAboutBugBounty',
    url: 'https://github.com/daffainfo/AllAboutBugBounty',
    category: 'Checklists & Methodologies',
    purpose: 'Organized methodology notes, filter bypasses, and payload references grouped by vulnerability type.',
    useWhen: 'Testing SSRF, IDOR, XSS, CSRF, or auth bypasses.',
  },
  {
    id: 'devansh-writeups',
    num: 18,
    repo: 'devanshbatham/Awesome-Bugbounty-Writeups',
    url: 'https://github.com/devanshbatham/Awesome-Bugbounty-Writeups',
    category: 'Checklists & Methodologies',
    purpose: 'Curated archive of real bug bounty write-ups grouped by bug class to learn how complex chains are discovered.',
    useWhen: 'Studying real-world impact framing and exploit chains.',
  },
  {
    id: 'hackerone-reports',
    num: 29,
    repo: 'reddelexc/hackerone-reports',
    url: 'https://github.com/reddelexc/hackerone-reports',
    category: 'Checklists & Methodologies',
    purpose: 'Categorized index of top publicly disclosed HackerOne reports sorted by vulnerability type and severity.',
    useWhen: 'Benchmarking severity and write-up quality before submitting.',
  },
  {
    id: 'awesome-api-security',
    num: 9,
    repo: 'arainho/awesome-api-security',
    url: 'https://github.com/arainho/awesome-api-security',
    category: 'Checklists & Methodologies',
    purpose: 'Curated collection of open-source tools, OWASP API Top 10 guides, and testing resources for REST and GraphQL APIs.',
    useWhen: 'Testing API authorization (BOLA/BFLA), rate limits, and schemas.',
  },
  {
    id: 'awesome-red-teaming',
    num: 11,
    repo: '0xMrNiko/Awesome-Red-Teaming',
    url: 'https://github.com/0xMrNiko/Awesome-Red-Teaming',
    category: 'Checklists & Methodologies',
    purpose: 'Categorized red-team resources covering initial access, C2 infrastructure, evasion, and adversary emulation.',
    useWhen: 'Expanding from web AppSec into adversary simulation.',
  },
  {
    id: 'awesome-web-security',
    num: 26,
    repo: 'qazbnm456/awesome-web-security',
    url: 'https://github.com/qazbnm456/awesome-web-security',
    category: 'Checklists & Methodologies',
    purpose: 'Deep reference index of web security research papers, browser internals, HTTP specs, and exploitation write-ups.',
    useWhen: 'Researching root causes behind modern web bug classes.',
  },
  {
    id: 'awesome-web-hacking',
    num: 27,
    repo: 'infoslack/awesome-web-hacking',
    url: 'https://github.com/infoslack/awesome-web-hacking',
    category: 'Checklists & Methodologies',
    purpose: 'Concise collection of web application security tools, practice labs, and exploitation references.',
    useWhen: 'Quick lookup of classic web hacking utilities.',
  },
  {
    id: 'awesome-pentest',
    num: 28,
    repo: 'enaqx/awesome-pentest',
    url: 'https://github.com/enaqx/awesome-pentest',
    category: 'Checklists & Methodologies',
    purpose: 'Broad catalog of penetration testing scanners, network frameworks, OSINT suites, and security reading lists.',
    useWhen: 'Comparing general pentest toolkits across stacks.',
  },

  // Dorks, OSINT & Recon
  {
    id: 'coffinxp-nuclei',
    num: 2,
    repo: 'coffinxp/nuclei-templates',
    url: 'https://github.com/coffinxp/nuclei-templates',
    category: 'Dorks, OSINT & Recon',
    purpose: 'Custom Nuclei YAML detection templates tuned for fast automated scanning of web CVEs and exposed panels.',
    useWhen: 'Running targeted Nuclei sweeps over live subdomains.',
  },
  {
    id: '0xkayala-nuclei',
    num: 3,
    repo: '0xKayala/Custom-Nuclei-Templates',
    url: 'https://github.com/0xKayala/Custom-Nuclei-Templates',
    category: 'Dorks, OSINT & Recon',
    purpose: 'Community-maintained custom Nuclei templates targeting misconfigurations, leaked files, and high-signal endpoints.',
    useWhen: 'Augmenting default Nuclei templates during recon.',
  },
  {
    id: 'dorks-collections',
    num: 5,
    repo: 'cipher387/Dorks-collections-list',
    url: 'https://github.com/cipher387/Dorks-collections-list',
    category: 'Dorks, OSINT & Recon',
    purpose: 'Meta-directory of search-engine dork repos and OSINT query lists across Google, Shodan, Censys, and GitHub.',
    useWhen: 'Passive recon to uncover indexed portals and files.',
  },
  {
    id: 'github-dorks',
    num: 6,
    repo: 'techgaun/github-dorks',
    url: 'https://github.com/techgaun/github-dorks',
    category: 'Dorks, OSINT & Recon',
    purpose: 'GitHub search dork list and CLI helper for spotting leaked secrets, API keys, and internal configs in public repos.',
    useWhen: 'Checking an organization’s public GitHub footprint.',
  },
  {
    id: 'taksec-google-dorks',
    num: 8,
    repo: 'TakSec/google-dorks-bug-bounty',
    url: 'https://github.com/TakSec/google-dorks-bug-bounty',
    category: 'Dorks, OSINT & Recon',
    purpose: 'Focused Google Dork strings built for finding open redirects, juicy parameters, admin logins, and sensitive files.',
    useWhen: 'Starting passive reconnaissance on a wild-card scope.',
  },
  {
    id: 'web-check',
    num: 12,
    repo: 'lissy93/web-check',
    url: 'https://github.com/lissy93/web-check',
    category: 'Dorks, OSINT & Recon',
    purpose: 'All-in-one OSINT website analyzer that inspects DNS, SSL certs, HTTP headers, tech stack, cookies, and endpoints.',
    useWhen: 'Profiling a target host’s surface in one view.',
  },
  {
    id: 'awesome-shodan',
    num: 13,
    repo: 'jakejarvis/awesome-shodan-queries',
    url: 'https://github.com/jakejarvis/awesome-shodan-queries',
    category: 'Dorks, OSINT & Recon',
    purpose: 'Curated Shodan search queries to locate exposed dashboards, cloud buckets, telemetry endpoints, and services.',
    useWhen: 'Asset discovery across ASN/IP ranges.',
  },
  {
    id: 'keyhacks',
    num: 17,
    repo: 'streaak/keyhacks',
    url: 'https://github.com/streaak/keyhacks',
    category: 'Dorks, OSINT & Recon',
    purpose: 'Verification commands showing how to safely confirm whether leaked third-party API keys are active and valid.',
    useWhen: 'Validating impact of tokens found in JS bundles or repos.',
  },
  {
    id: 'onedorkforall',
    num: 19,
    repo: 'SecShiv/OneDorkForAll',
    url: 'https://github.com/SecShiv/OneDorkForAll',
    category: 'Dorks, OSINT & Recon',
    purpose: 'Consolidated multi-source collection of Google dorks aggregated for fast target surface discovery.',
    useWhen: 'Sweeping indexed endpoints before active fuzzing.',
  },
  {
    id: 'tomnomnom-hacks',
    num: 30,
    repo: 'tomnomnom/hacks',
    url: 'https://github.com/tomnomnom/hacks',
    category: 'Dorks, OSINT & Recon',
    purpose: 'Unix-friendly Go and shell recon micro-tools built for fast piping across subdomain and URL workflows.',
    useWhen: 'Building lightweight custom CLI recon pipelines.',
  },

  // Payloads, WAF & XSS
  {
    id: 'awesomexss',
    num: 7,
    repo: 's0md3v/AwesomeXSS',
    url: 'https://github.com/s0md3v/AwesomeXSS',
    category: 'Payloads, WAF & XSS',
    purpose: 'Curated XSS payloads, filter-evasion vectors, polyglots, and DOM/context breakout notes.',
    useWhen: 'Testing reflected, stored, and DOM XSS sanitization.',
  },
  {
    id: 'awesome-waf',
    num: 10,
    repo: '0xInfection/Awesome-WAF',
    url: 'https://github.com/0xInfection/Awesome-WAF',
    category: 'Payloads, WAF & XSS',
    purpose: 'Reference guide on Web Application Firewall fingerprinting, signature behavior, and payload obfuscation/bypasses.',
    useWhen: 'Diagnosing blocked requests behind Cloudflare, Akamai, or AWS WAF.',
  },
  {
    id: 'payloadsallthethings',
    num: 14,
    repo: 'swisskyrepo/PayloadsAllTheThings',
    url: 'https://github.com/swisskyrepo/PayloadsAllTheThings',
    category: 'Payloads, WAF & XSS',
    purpose: 'Comprehensive repository of injection payloads, bypasses, and exploit snippets for virtually every web & cloud bug class.',
    useWhen: 'Crafted exploitation testing across SQLi, SSTI, XXE, SSRF, JWT, and deserialization.',
  },

  // Wordlists & Fuzzing Patterns
  {
    id: 'seclists',
    num: 31,
    repo: 'danielmiessler/SecLists',
    url: 'https://github.com/danielmiessler/SecLists',
    category: 'Wordlists & Fuzzing Patterns',
    purpose: 'Industry-standard collection of wordlists for discovery, fuzzing, usernames, passwords, URLs, and sensitive patterns.',
    useWhen: 'Baseline wordlist set for ffuf, feroxbuster, and Burp Intruder.',
  },
  {
    id: 'assetnote-wordlists',
    repo: 'assetnote/commonspeak2-wordlists (wordlists.assetnote.io)',
    url: 'https://wordlists.assetnote.io/',
    secondaryUrl: 'https://github.com/assetnote/commonspeak2-wordlists',
    category: 'Wordlists & Fuzzing Patterns',
    purpose: 'Freshly compiled, high-signal content discovery, API route, parameter, and subdomain wordlists generated from real internet data.',
    useWhen: 'Directory, API, and virtual-host fuzzing on modern apps.',
  },
  {
    id: 'onelistforall',
    repo: 'six2dez/OneListForAll',
    url: 'https://github.com/six2dez/OneListForAll',
    category: 'Wordlists & Fuzzing Patterns',
    purpose: 'Massive deduplicated web-fuzzing mega-wordlist merging top community discovery lists.',
    useWhen: 'Deep brute-forcing when smaller lists miss custom routes.',
  },
  {
    id: 'jhaddix-all-txt',
    repo: 'jhaddix/content_discovery_all.txt (Gist)',
    url: 'https://gist.github.com/jhaddix/b80ea67d85c13206125806f0828f4d10',
    category: 'Wordlists & Fuzzing Patterns',
    purpose: 'Classic masterlist of content-discovery URLs and filenames tailored for Gobuster and ffuf.',
    useWhen: 'Quick broad web endpoint discovery.',
  },
  {
    id: 'fuzzdb',
    num: 25,
    repo: 'fuzzdb-project/fuzzdb',
    url: 'https://github.com/fuzzdb-project/fuzzdb',
    category: 'Wordlists & Fuzzing Patterns',
    purpose: 'Canonical dictionary of attack patterns, fault-injection payloads, predictable paths, and error regexes.',
    useWhen: 'Black-box input fuzzing and error-based detection.',
  },
  {
    id: 'leaky-paths',
    num: 16,
    repo: 'ayoubfathi/leaky-paths',
    url: 'https://github.com/ayoubfathi/leaky-paths',
    category: 'Wordlists & Fuzzing Patterns',
    purpose: 'Focused wordlist of high-signal endpoints linked to DevOps internals, framework debug pages, configs, and leaky APIs.',
    useWhen: 'Fast passive-like path probing on freshly discovered hosts.',
  },
  {
    id: 'gf-patterns',
    repo: '1ndianl33t/Gf-Patterns',
    url: 'https://github.com/1ndianl33t/Gf-Patterns',
    category: 'Wordlists & Fuzzing Patterns',
    purpose: 'Grep patterns for `gf` to classify gathered URLs by likely bug parameter (SSRF, RCE, LFI, SQLi, SSTI, IDOR, Redirect).',
    useWhen: 'Triaging thousands of wayback/katana URLs into testable buckets.',
  },

  // AI Red-Team & Scanners
  {
    id: 'claude-bughunter',
    repo: 'elementalsouls/Claude-BugHunter',
    url: 'https://github.com/elementalsouls/Claude-BugHunter',
    category: 'AI Red-Team & Scanners',
    purpose: 'Claude Code skill bundle for bug hunting and external red-team engagements — 88 skills, 17 slash commands, and 681 disclosed-report patterns across 24 vulnerability classes.',
    useWhen: 'Turning Claude Code into an automated external recon and vulnerability analyst.',
  },
  {
    id: 'projectdiscovery-nuclei',
    repo: 'projectdiscovery/nuclei',
    url: 'https://github.com/projectdiscovery/nuclei',
    category: 'AI Red-Team & Scanners',
    purpose: 'Fast YAML template-based vulnerability scanner executing thousands of CVE, misconfiguration, API, DNS, and cloud checks in minutes.',
    useWhen: 'Running rapid community-backed scans across wide targets (free alternative to paid scanners).',
  },
  {
    id: 'bbot',
    repo: 'blacklanternsecurity/bbot',
    url: 'https://github.com/blacklanternsecurity/bbot',
    category: 'AI Red-Team & Scanners',
    purpose: 'Recursive, modular internet & OSINT scanner that automates subdomain discovery, port scans, tech fingerprinting, and recon chains.',
    useWhen: 'Automated attack-surface mapping on large in-scope domains.',
  },
  {
    id: 'hexstrike-ai',
    repo: '0x4m4/hexstrike-ai',
    url: 'https://github.com/0x4m4/hexstrike-ai',
    category: 'AI Red-Team & Scanners',
    purpose: 'MCP server giving AI agents (Claude, GPT, Copilot) direct autonomous access to 150+ pentesting and recon tools.',
    useWhen: 'Orchestrating AI-assisted vulnerability scanning inside scoped labs.',
  },
  {
    id: 'pentest-swarm',
    repo: 'Armur-Ai/Pentest-Swarm-AI',
    url: 'https://github.com/Armur-Ai/Pentest-Swarm-AI',
    category: 'AI Red-Team & Scanners',
    purpose: 'Open-source multi-agent AI pentester coordinating recon, exploitation, and reporting agents automatically on authorized targets.',
    useWhen: 'Benchmarking agentic pentesting workflows against web targets.',
  },

  // AppSec, Scanners & Red-Team Suites
  {
    id: 'owasp-zap',
    repo: 'zaproxy/zaproxy',
    url: 'https://github.com/zaproxy/zaproxy',
    category: 'AppSec, Scanners & Red-Team Suites',
    purpose: 'OWASP web application security proxy & DAST scanner that intercepts, modifies, fuzzes, and replays browser HTTP/HTTPS traffic.',
    useWhen: 'Full-featured open-source proxy & automated web scanner instead of paid Burp Pro.',
  },
  {
    id: 'greenbone-openvas',
    repo: 'greenbone/openvas-scanner',
    url: 'https://github.com/greenbone/openvas-scanner',
    category: 'AppSec, Scanners & Red-Team Suites',
    purpose: 'Full open-source network vulnerability management engine that scans hosts/services, scores findings by severity, and tracks remediation.',
    useWhen: 'Comprehensive network vulnerability assessment instead of commercial Nessus Pro.',
  },
  {
    id: 'wazuh-siem',
    repo: 'wazuh/wazuh',
    url: 'https://github.com/wazuh/wazuh',
    category: 'AppSec, Scanners & Red-Team Suites',
    purpose: 'Unified open-source SIEM and XDR security platform for log collection, endpoint threat detection, integrity monitoring, and incident triage.',
    useWhen: 'Blue-team detection engineering, lab monitoring, and purple-team validation.',
  },
  {
    id: 'metasploit-framework',
    repo: 'rapid7/metasploit-framework',
    url: 'https://github.com/rapid7/metasploit-framework',
    category: 'AppSec, Scanners & Red-Team Suites',
    purpose: 'Industry-standard penetration testing & exploitation framework with modular exploits, auxiliary scanners, payloads, and post-exploitation sessions.',
    useWhen: 'Authorized vulnerability verification and internal network lab testing.',
  },
  {
    id: 'mitre-caldera',
    repo: 'apache/caldera (MITRE Caldera)',
    url: 'https://github.com/apache/caldera',
    secondaryUrl: 'https://github.com/mitre/caldera',
    category: 'AppSec, Scanners & Red-Team Suites',
    purpose: 'MITRE’s automated adversary emulation platform that runs scripted MITRE ATT&CK chains to measure whether defenses detect real TTPs.',
    useWhen: 'Adversary emulation and detection coverage testing in blue/purple-team exercises.',
  },
  {
    id: 'aquasecurity-trivy',
    repo: 'aquasecurity/trivy',
    url: 'https://github.com/aquasecurity/trivy',
    category: 'AppSec, Scanners & Red-Team Suites',
    purpose: 'All-in-one cloud-native security scanner detecting CVEs, secrets, SBOM issues, and misconfigurations across Docker images, Kubernetes, and Terraform.',
    useWhen: 'CI/CD container, IaC, and dependency auditing before production deploy.',
  },
  {
    id: 'gophish',
    repo: 'gophish/gophish',
    url: 'https://github.com/gophish/gophish',
    category: 'AppSec, Scanners & Red-Team Suites',
    purpose: 'Self-hosted open-source phishing simulation framework for running controlled security-awareness campaigns and measuring click/submit metrics.',
    useWhen: 'Authorized employee awareness training and social-engineering simulations.',
  },
  {
    id: 'crackmapexec',
    repo: 'byt3bl33d3r/CrackMapExec',
    url: 'https://github.com/byt3bl33d3r/CrackMapExec',
    category: 'AppSec, Scanners & Red-Team Suites',
    purpose: 'Post-exploitation swiss army knife for internal Windows and Active Directory networks — enumerating hosts, lateral movement, and credential checks.',
    useWhen: 'Internal AD lab assessments and lateral-movement auditing.',
  },

  // Proviesec Toolkit
  {
    id: 'proviesec-org',
    repo: 'Proviesec (GitHub Org)',
    url: 'https://github.com/Proviesec',
    category: 'Proviesec Toolkit',
    purpose: 'Bug bounty security organization hosting fuzzers, Google/GitHub dork lists, wordlists, and payload collections.',
    useWhen: 'Browsing the full suite of Proviesec offensive tools.',
  },
  {
    id: 'proviesec-psfuzz',
    repo: 'Proviesec/PSFuzz',
    url: 'https://github.com/Proviesec/PSFuzz',
    category: 'Proviesec Toolkit',
    purpose: 'Fast directory and file path web fuzzer built for bug bounty content discovery.',
    useWhen: 'Enumerating hidden files and directories on web targets.',
  },
  {
    id: 'proviesec-google-dorks',
    repo: 'Proviesec/google-dorks',
    url: 'https://github.com/Proviesec/google-dorks',
    category: 'Proviesec Toolkit',
    purpose: 'Curated Google Dorks for locating exposed documents, admin panels, and misconfigured endpoints.',
    useWhen: 'Passive Google search recon across bug bounty domains.',
  },
  {
    id: 'proviesec-github-dorks',
    repo: 'Proviesec/github-dorks',
    url: 'https://github.com/Proviesec/github-dorks',
    category: 'Proviesec Toolkit',
    purpose: 'GitHub dork queries aimed at spotting leaked tokens, credentials, and environment files.',
    useWhen: 'Checking target repositories for accidental secret commits.',
  },
  {
    id: 'proviesec-xss',
    repo: 'Proviesec/xss-payload-list',
    url: 'https://github.com/Proviesec/xss-payload-list',
    category: 'Proviesec Toolkit',
    purpose: 'Ready-to-use XSS payload list for fuzzing input parameters and filter bypasses.',
    useWhen: 'Feeding XSS payloads into Burp Intruder or custom scripts.',
  },
  {
    id: 'proviesec-dirs',
    repo: 'Proviesec/directory-files-payload-lists',
    url: 'https://github.com/Proviesec/directory-files-payload-lists',
    category: 'Proviesec Toolkit',
    purpose: 'Wordlists specifically curated for directory and sensitive-file web scans.',
    useWhen: 'Pairing with PSFuzz or ffuf on web roots.',
  },
  {
    id: 'proviesec-pbbds',
    repo: 'Proviesec/Proviesec-Bug-Bounty-Dorking-Site-PBBDS',
    url: 'https://github.com/Proviesec/Proviesec-Bug-Bounty-Dorking-Site-PBBDS',
    category: 'Proviesec Toolkit',
    purpose: 'Interactive web-based bug bounty dorking helper to launch targeted search queries quickly.',
    useWhen: 'Point-and-click target dorking without memorizing syntax.',
  },

  // Bug Bounty One-Liners
  {
    id: 'awesome-oneliner',
    repo: 'dwisiswant0/awesome-oneliner-bugbounty',
    url: 'https://github.com/dwisiswant0/awesome-oneliner-bugbounty',
    category: 'Bug Bounty One-Liners',
    purpose: 'Battle-tested shell one-liners chaining subfinder, httpx, waybackurls, gf, nuclei, and ffuf into rapid sweeps.',
    useWhen: 'Spinning up immediate CLI recon pipelines from terminal.',
  },
  {
    id: 'twseptian-oneliner',
    repo: 'twseptian/oneliner-bugbounty',
    url: 'https://github.com/twseptian/oneliner-bugbounty',
    category: 'Bug Bounty One-Liners',
    purpose: 'Practical terminal one-liners for subdomain discovery, JS scraping, parameter probing, and common bug triage.',
    useWhen: 'Quick command-line checks during live hunting sessions.',
  },
  {
    id: '0xpugal-oneliners',
    repo: '0xPugal/One-Liners',
    url: 'https://github.com/0xPugal/One-Liners',
    category: 'Bug Bounty One-Liners',
    purpose: 'Collection of Unix one-liners covering recon automation, open redirect/XSS/SSRF checks, and mass target filtering.',
    useWhen: 'Chaining stdin/stdout CLI security utilities quickly.',
  },
  {
    id: 'daffainfo-oneliner',
    repo: 'daffainfo/Oneliner-Bugbounty',
    url: 'https://github.com/daffainfo/Oneliner-Bugbounty',
    category: 'Bug Bounty One-Liners',
    purpose: 'Compact shell one-liner recipes for asset collection, secret extraction, and fast endpoint filtering.',
    useWhen: 'Rapid target profiling in a clean shell.',
  },
];

function loadSavedMap() {
  try {
    const saved = JSON.parse(localStorage.getItem(BOUNTY_REPOS_STATE_KEY) ?? '{}');
    return saved && typeof saved === 'object' ? saved : {};
  } catch {
    return {};
  }
}

function saveSavedMap(map) {
  try {
    localStorage.setItem(BOUNTY_REPOS_STATE_KEY, JSON.stringify(map));
  } catch {
    /* ignore */
  }
}

function el(tag, text = '', className = '') {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function extLink(text, href, className = '') {
  const a = el('a', text, className);
  a.href = href;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  return a;
}

function escapeCsvCell(value) {
  const content = String(value ?? '');
  const safe = /^[\t\r\n ]*[=+@-]/.test(content) ? "'" + content : content;
  return '"' + safe.replaceAll('"', '""') + '"';
}

export function showBountyRepos(panel, onNavigate) {
  if (!panel) return;
  let savedMap = loadSavedMap();
  let activeCategory = 'all';
  let savedOnly = false;
  let searchQuery = '';

  const head = el('div', '', 'panel-head');
  head.append(el('h2', 'Bug bounty GitHub repos'));

  const actions = el('div', '', 'row-actions');
  if (typeof onNavigate === 'function') {
    const backBtn = el('button', '← Disclosure programs', 'tab-btn');
    backBtn.type = 'button';
    backBtn.addEventListener('click', () => onNavigate('bug-bounty'));
    actions.append(backBtn);
  }
  const csvBtn = el('button', 'Download CSV', '');
  csvBtn.type = 'button';
  csvBtn.addEventListener('click', () => {
    const rows = [
      ['#', 'Repository', 'URL', 'Category', 'What it is for', 'Use when', 'Bookmarked'],
      ...bugBountyRepos.map((item, idx) => [
        item.num ?? idx + 1,
        item.repo,
        item.url,
        item.category,
        item.purpose,
        item.useWhen,
        savedMap[item.id] ? 'Yes' : 'No',
      ]),
    ];
    const url = URL.createObjectURL(
      new Blob(['\uFEFF' + rows.map(r => r.map(escapeCsvCell).join(',')).join('\r\n')], {type: 'text/csv;charset=utf-8'})
    );
    const anchor = el('a');
    anchor.href = url;
    anchor.download = 'dayboard-bug-bounty-repos.csv';
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  const mdStatus = el('span', '', 'meta');
  const mdBtn = el('button', 'Copy Markdown', 'tab-btn');
  mdBtn.type = 'button';
  mdBtn.addEventListener('click', async () => {
    const lines = bugBountyRepos.map(
      item => `- [${item.repo}](${item.url}) — *${item.category}*: ${item.purpose}`
    );
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      mdStatus.textContent = 'Copied ' + lines.length + ' repos';
    } catch {
      mdStatus.textContent = lines.length + ' repos ready';
    }
  });

  actions.append(csvBtn, mdBtn, mdStatus);
  head.append(actions);

  const intro = el(
    'p',
    'Curated GitHub repositories, wordlists, AI red-team agents, Proviesec tools, and CLI one-liners for bug bounty hunting — paired side-by-side with what each repo is for.',
    'meta'
  );

  const toolbar = el('div', '', 'toolbar');
  const search = document.createElement('input');
  search.type = 'search';
  search.placeholder = 'Search repo, owner, dork, nuclei, bbot, wordlist…';
  search.setAttribute('aria-label', 'Search bug bounty GitHub repos');

  const countLabel = el('span', '', 'meta');

  const savedToggle = el('button', 'Saved only', 'tab-btn');
  savedToggle.type = 'button';
  savedToggle.setAttribute('aria-pressed', 'false');

  toolbar.append(search, savedToggle, countLabel);

  const categoryBar = el('div', '', 'toolbar');
  categoryBar.setAttribute('role', 'tablist');
  categoryBar.setAttribute('aria-label', 'Filter repos by category');

  const listHost = el('div');

  const filtered = () => {
    const q = searchQuery.trim().toLowerCase();
    return bugBountyRepos.filter(item => {
      if (activeCategory !== 'all' && item.category !== activeCategory) return false;
      if (savedOnly && !savedMap[item.id]) return false;
      if (!q) return true;
      return [item.repo, item.category, item.purpose, item.useWhen, String(item.num || '')]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  };

  const renderCategoryPills = () => {
    categoryBar.replaceChildren();
    const makePill = (value, label) => {
      const btn = el('button', label, 'tab-btn' + (activeCategory === value ? ' active' : ''));
      btn.type = 'button';
      btn.setAttribute('aria-pressed', String(activeCategory === value));
      btn.addEventListener('click', () => {
        activeCategory = value;
        renderList();
      });
      return btn;
    };
    categoryBar.append(makePill('all', 'All (' + bugBountyRepos.length + ')'));
    for (const cat of bountyRepoCategories) {
      const total = bugBountyRepos.filter(item => item.category === cat).length;
      categoryBar.append(makePill(cat, cat + ' (' + total + ')'));
    }
  };

  const renderList = () => {
    renderCategoryPills();
    savedToggle.className = 'tab-btn' + (savedOnly ? ' active' : '');
    savedToggle.setAttribute('aria-pressed', String(savedOnly));

    const visible = filtered();
    const savedCount = bugBountyRepos.filter(item => savedMap[item.id]).length;
    countLabel.textContent = `${visible.length} of ${bugBountyRepos.length} repos (${savedCount} saved)`;

    listHost.replaceChildren();
    if (!visible.length) {
      listHost.append(el('p', 'No bug bounty GitHub repositories match your current filter.', 'empty'));
      return;
    }

    const categoriesToRender =
      activeCategory === 'all'
        ? bountyRepoCategories.filter(cat => visible.some(item => item.category === cat))
        : [activeCategory];

    for (const cat of categoriesToRender) {
      const items = visible.filter(item => item.category === cat);
      if (!items.length) continue;

      const box = el('section', '', 'extra-res-box');
      const boxHead = el('div', '', 'panel-head');
      boxHead.append(el('h3', `${cat} (${items.length})`));
      box.append(boxHead);

      for (const item of items) {
        const row = el('div', '', 'extra-res-row');

        const leftCol = el('div', '', 'extra-res-nav');
        const mainLink = extLink((item.num ? `#${item.num} · ` : '') + item.repo, item.url, 'extra-res-link');
        leftCol.append(mainLink);
        if (item.secondaryUrl) {
          const sub = el('div', '', 'extra-res-sublinks');
          sub.append(extLink('GitHub mirror →', item.secondaryUrl));
          leftCol.append(sub);
        }

        const rightCol = el('div', '', 'extra-res-desc');
        const descLine = el('div');
        descLine.append(
          el('strong', 'What it is for'),
          el('p', item.purpose)
        );
        const whenNote = el('div', 'Use when: ' + item.useWhen, 'meta');

        const saveBtn = el(
          'button',
          savedMap[item.id] ? '✓ Saved' : '☆ Save',
          'tab-btn' + (savedMap[item.id] ? ' active' : '')
        );
        saveBtn.type = 'button';
        saveBtn.setAttribute('aria-pressed', String(Boolean(savedMap[item.id])));
        saveBtn.addEventListener('click', () => {
          if (savedMap[item.id]) delete savedMap[item.id];
          else savedMap[item.id] = true;
          saveSavedMap(savedMap);
          renderList();
        });

        const rightFlex = el('div', '', 'bounty-repo-detail');
        const textBlock = el('div');
        textBlock.append(descLine, whenNote);
        rightFlex.append(textBlock, saveBtn);
        rightCol.append(rightFlex);

        row.append(leftCol, rightCol);
        box.append(row);
      }

      listHost.append(box);
    }
  };

  search.addEventListener('input', () => {
    searchQuery = search.value;
    renderList();
  });

  savedToggle.addEventListener('click', () => {
    savedOnly = !savedOnly;
    renderList();
  });

  renderList();
  panel.append(head, intro, toolbar, categoryBar, listHost);
}

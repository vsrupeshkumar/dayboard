import {ownersFor, githubOrgs} from './team-assignments.js';
const link = (label,url) => ({label,url});
const github = username => link('@' + username,'https://github.com/' + username);

export const aossie = {
  id:'aossie',
  name:'AOSSIE',
  program:'Google Summer of Code',
  logo:'./assets/aossie.svg',
  fullName:'Australian Open Source Software Innovation and Education',
  project:'Ell-ena',
  year:2026,
  contributor:'Dhruvi Srivastava',
  contributorProfile:'https://in.linkedin.com/in/dhruvvisri',
  summary:'Mobile Prototype to Production Ready AI Assistant',
  topics:['Self-hosted Faster-Whisper transcription','RAG across meetings, tasks and tickets','GitHub issue sync and webhooks','Flutter Web and production deployment'],
  contactPolicy:'Use AOSSIE’s official Discord for GSoC questions. AOSSIE prohibits private DMs and unofficial channels between prospective applicants and mentors. Ask where Ell-ena discussions happen and post your question publicly.',
  community:[
    link('AOSSIE Main Discord','https://discord.gg/xnmAPS7zqB'),
    link('Stability Nexus Discord','https://discord.gg/fuuWX4AbJt'),
    link('Communication rules','https://github.com/AOSSIE-Org/Info/blob/main/Rules/Communication.md')
  ],
  resources:[
    link('Ell-ena repository','https://github.com/AOSSIE-Org/Ell-ena'),
    link('AOSSIE on GitHub','https://github.com/AOSSIE-Org'),
    link('Contributor guidelines','https://github.com/AOSSIE-Org/Info'),
    link('GSoC 2026 organization listing','https://summerofcode.withgoogle.com/programs/2026/organizations/aossie'),
    link('AOSSIE programs','https://aossie.org/en/programs')
  ],
  repositories:['https://github.com/AOSSIE-Org','https://github.com/AOSSIE-Org/Ell-ena'],
  mentors:[
    {
      id:'bruno',name:'Dr. Bruno Woltzenlogel Paleo',role:'AOSSIE founder and organization administrator',
      discord:'@b.wp',github:[github('ceilican'),github('Zahnentferner')],
      background:'Formal methods, computational logic, automated reasoning, blockchain, and open-source leadership.',
      profiles:[link('LinkedIn','https://www.linkedin.com/in/brunowp/'),link('Personal website','https://paleo.woltzenlogel.org/'),link('GitLab','https://gitlab.com/bruno-wp'),link('Google Scholar','https://scholar.google.com/citations?user=m8dFEawAAAAJ'),link('ResearchGate','https://www.researchgate.net/profile/Bruno-Woltzenlogel-Paleo'),link('Academia.edu','https://independent.academia.edu/BrunoWoltzenlogelPaleo'),link('ORCID','https://orcid.org/0000-0002-4087-3856')],
      evidence:[link('AOSSIE account and Discord mapping','https://aossie-website.vercel.app/ideas/2026/Bot')],
      note:'His website links to ceilican. AOSSIE lists Zahnentferner. These are kept as separate profile links.'
    },
    {
      id:'yatika',name:'Yatika Kain',role:'GSoC 2025 EduAid contributor and GSoC 2026 Ell-ena mentor',
      discord:'Unverified',github:[github('yatikakain')],
      background:'Adaptive AI quizzes, cross-platform desktop apps, PDF optimization with Web Workers, YouTube quizzes, and browser extensions.',
      profiles:[link('LinkedIn','https://www.linkedin.com/in/yatika-kain-4475492a0/'),link('EduAid GSoC 2025 final report','https://github.com/yatikakain/GSoC-2025')],
      evidence:[link('EduAid final report','https://github.com/yatikakain/GSoC-2025')]
    },
    {
      id:'madhav',name:'Madhav Gupta',role:'AOSSIE contributor, GSoC 2025 alumnus, and GSoC 2026 Ell-ena mentor',
      discord:'@m4dhav',github:[github('M4dhav')],
      background:'Flutter, Dart, mobile and full-stack engineering, AI and RAG, and backend infrastructure.',
      profiles:[link('LinkedIn','https://www.linkedin.com/in/m4dhav/'),link('X','https://x.com/M4dhav1'),link('Portfolio','https://www.m4dhav.tech/')],
      evidence:[link('AOSSIE account and Discord mapping','https://aossie-website.vercel.app/ideas/2026/DevOps')]
    },
    {
      id:'garv',name:'Garv Agarwal (SharkyBytes)',role:'GSoC 2025 Ell-ena contributor and GSoC 2026 Ell-ena mentor',
      discord:'@sharkybytes_',github:[github('SharkyBytes')],
      background:'Built an earlier version of Ell-ena, an AI-powered task manager, during GSoC 2025.',
      profiles:[link('LinkedIn','https://www.linkedin.com/in/garv--agarwal/'),link('Ell-ena GSoC 2025 final report','https://gist.github.com/SharkyBytes/47719252ecfc2ab5dfbef6a7ae39335e')],
      evidence:[link('AOSSIE account and Discord mapping','https://aossie-website.vercel.app/ideas/2026/Bot')]
    }
  ],
  geography:{label:'Australia',description:'AOSSIE is an Australian open-source organization.'},
  draft:'Hi everyone! I’ve been reading about Dhruvi Srivastava’s GSoC 2026 work on Ell-ena. I’m interested in the architecture around transcription and GitHub issue sync. Could you point me to the current architecture docs or a good first issue for a new contributor? Thanks!'
};

export const featuredOrganizations = [aossie];

const orgEntry = (program,name,repositories,extra = {}) => ({
  id:name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''),
  program,
  name,
  repositories:Array.isArray(repositories) ? repositories : [repositories],
  ...extra
});

const gsocOrganizations = [
  ['AboutCode','https://github.com/aboutcode-org'],
  ['InVesalius','https://github.com/invesalius/invesalius3'],
  ['NumFOCUS','https://github.com/numfocus'],
  ['Sugar Labs','https://github.com/sugarlabs'],
  ['OWASP','https://github.com/OWASP'],
  ['Mifos Initiative','https://github.com/openMF'],
  ['OpenAstronomy (Stingray)',['https://github.com/OpenAstronomy','https://github.com/StingraySoftware/stingray']],
  ['Ruby','https://github.com/ruby'],
  ['NRNB (National Resource for Network Biology)','https://github.com/nrnb'],
  ['Kiwix','https://github.com/kiwix'],
  ['GA4GH','https://github.com/ga4gh'],
  ['cBioPortal','https://github.com/cBioPortal'],
  ['INCF','https://github.com/INCF'],
  ['JdeRobot','https://github.com/JdeRobot'],
  ['JSON Schema','https://github.com/json-schema-org'],
  ['OpenVINO Toolkit','https://github.com/openvinotoolkit'],
  ['KDE Community',['https://invent.kde.org','https://github.com/KDE']],
  ['PEcAn Project','https://github.com/PecanProject'],
  ['Zulip','https://github.com/zulip'],
  ['DAGG / Dagger',['https://github.com/dagg','https://github.com/dagger']],
  ['OSGeo','https://github.com/OSGeo'],
  ['Open Transit Software Foundation',['https://github.com/OneBusAway','https://opentransitsoftwarefoundation.org']],
  ['CCExtractor','https://github.com/CCExtractor'],
  ['MoFA','https://github.com/mofa-org/mofa'],
  ['CircuitVerse','https://github.com/CircuitVerse'],
  ['CNCF - kpt','https://github.com/kptdev'],
  ['Ceph','https://github.com/ceph'],
  ['Processing Foundation','https://github.com/processing'],
  ['Rocket.Chat','https://github.com/RocketChat'],
  ['ns-3',['https://gitlab.com/nsnam/ns-3-dev','https://github.com/nsnam/ns-3-dev-git']],
  ['UC OSPO','https://github.com/UC-OSPO-Network'],
  ['Git','https://github.com/git/git'],
  ['OneBusAway','https://github.com/OneBusAway'],
  ['Manifold','https://github.com/elalish/manifold'],
  ['Open Technologies Alliance - GFOSS','https://github.com/eellak'],
  ['CERN-HSF','https://github.com/HSF'],
  ['Apache Software Foundation','https://github.com/apache'],
  ['KubeVirt','https://github.com/kubevirt'],
  ['ML4SCI','https://github.com/ML4SCI'],
  ['Wikimedia Foundation','https://github.com/wikimedia'],
  ['Intel','https://github.com/intel'],
  ['OpenMS','https://github.com/OpenMS/OpenMS'],
  ['Tiled','https://github.com/mapeditor/tiled'],
  ['Alaska','https://github.com/uaanchorage/GSoC'],
  ['FLARE (Mandiant)','https://github.com/mandiant/flare-gsoc'],
  ['Submitty',['https://github.com/Submitty','https://github.com/Submitty/Submitty'],'GSoC 2024'],
  ['CRIU','https://github.com/checkpoint-restore/criu'],
  ['Stellar Group - HPX',['https://github.com/STEllAR-GROUP','https://github.com/TheHPXProject/hpx'],'GSoC 2026']
].map(([name,repositories,profileLabel = 'GSoC',notes]) => orgEntry('Google Summer of Code',name,repositories,{
  profileLabel,
  ...(notes ? {notes} : {})
}));

const lfxOrganizations = [
  ['etcd (CNCF)','https://github.com/etcd-io/etcd'],
  ['SONiC','https://github.com/sonic-net'],
  ['CNCF (Headlamp)','https://github.com/headlamp-k8s/headlamp'],
  ['Meshery','https://github.com/meshery/meshery'],
  ['CNCF Harbor','https://github.com/goharbor/harbor'],
  ['Kmesh','https://github.com/kmesh-net/kmesh'],
  ['CNCF - KubeStellar','https://github.com/kubestellar/kubestellar'],
  ['Apicurio','https://github.com/Apicurio'],
  ['Volcano','https://github.com/volcano-sh/volcano'],
  ['Jaeger Tracing','https://github.com/jaegertracing'],
  ['Caracal','https://github.com/Garudex-Labs/caracal'],
  ['PipeCD','https://github.com/pipe-cd/pipecd'],
  ['WasmEdge','https://github.com/WasmEdge/WasmEdge'],
  ['Fabric-X EVM','https://github.com/hyperledger/fabric-x-evm'],
  ['Open Mainframe Project','https://github.com/openmainframeproject'],
  ['Kyverno','https://github.com/kyverno/kyverno'],
  ['Lima','https://github.com/lima-vm/lima'],
  ['CNCF - Microcks','https://github.com/microcks/microcks'],
  ['Hyphae (LF Energy)','https://github.com/hyphae'],
  ['OpenSSF','https://github.com/ossf'],
  ['CNCF - Cartography','https://github.com/cartography-cncf/cartography'],
  ['KubeEdge','https://github.com/kubeedge/kubeedge'],
  ['Kubescape','https://github.com/kubescape/kubescape'],
  ['Podman / Container Tools',['https://github.com/containers/podman','https://github.com/containers']],
  ['Web3j','https://github.com/LFDT-web3j/web3j'],
  ['KEcoLab','https://github.com/KDE/kecolab'],
  ['OpenCost','https://github.com/opencost/opencost'],
  ['Kubero','https://github.com/kubero-dev/kubero'],
  ['Hyperledger (LF Decentralized Trust)','https://github.com/hyperledger'],
  ['Magma','https://github.com/magma/magma']
].map(([name,repositories]) => orgEntry('LFX Mentorship',name,repositories,{profileLabel:'LFX Mentorship'}));

const sobOrganizations = [
  ['SeedSigner','https://github.com/SeedSigner/seedsigner','seedsigner'],
  ['Stable Channels','https://github.com/toneloc/stable-channels','stable-channels'],
  ['Coinswap','https://github.com/citadel-tech/coinswap','coinswap'],
  ['Shopstr','https://github.com/shopstr-eng/shopstr','shopstr'],
  ['Braidpool','https://github.com/braidpool/braidpool','braidpool'],
  ['VLS (Validating Lightning Signer)','https://gitlab.com/lightning-signer/validating-lightning-signer','vls'],
  ['JAM (JoinMarket)','https://github.com/joinmarket-webui/jam','jam'],
  ['Kern','https://www.summerofbitcoin.org/organizations','kern','ESP32-P4 air-gapped signing project'],
  ['hoytech/strfry','https://github.com/hoytech/strfry','strfry'],
  ['Bitcoin Fuzz','https://github.com/bitcoinfuzz/bitcoinfuzz','bitcoin-fuzz'],
  ['Bitcoin Design Community','https://github.com/BitcoinDesign','bitcoin-design'],
  ['Unchained',['https://github.com/caravan-bitcoin/caravan','https://github.com/unchained-capital/caravan'],'caravan','SoB 2025 · Caravan','Tracker history (SoB 2025)']
].map(([name,repositories,sobId,notes,profileLabel = 'Tracker history']) => orgEntry('Summer of Bitcoin',name,repositories,{
  profileLabel,
  profileRoute:'#open-source/program-1/history/' + sobId,
  ...(notes ? {notes} : {})
}));

const mlhOrganizations = [
  ['MLH Fellowship (@MLH-Fellowship)','https://github.com/MLH-Fellowship','Official MLH Fellowship pods, orientation templates & cohort projects · Spring 2027 deadline Jan 4, 2027'],
  ['GitHub (Externship & Docs)','https://github.com/github','GitHub Externship Track & open-source documentation/tooling'],
  ['Meta Open Source','https://github.com/facebook','Meta-sponsored Open Source Track cohorts'],
  ['Solana Labs','https://github.com/solana-labs','Web3 Engineering pods & Solana orientation projects'],
  ['FastAPI','https://github.com/fastapi/fastapi','Open Source Track Python backend ecosystem'],
  ['Next.js (Vercel)','https://github.com/vercel/next.js','Open Source Track full-stack React framework ecosystem']
].map(([name,repositories,notes]) => orgEntry('MLH Fellowship',name,repositories,{
  profileLabel:'MLH Fellowship',
  notes
}));

const outreachyOrganizations = [
  ['Outreachy Platform (outreachy/website)','https://github.com/outreachy/website','Outreachy portal codebase (Python/Django) · $7,000 USD stipend (30 hrs/wk)'],
  ['The Rust Project','https://github.com/rust-lang','Participating Outreachy community (rustc, Cargo & core tools)'],
  ['Servo','https://github.com/servo/servo','Rust web browser engine (Linux Foundation Europe)'],
  ['CNCF OpenTelemetry','https://github.com/open-telemetry','Cloud-native observability SDKs & tooling'],
  ['GNOME','https://github.com/GNOME','Desktop environment & GTK ecosystem'],
  ['OCaml','https://github.com/ocaml','Functional systems language & compiler tooling'],
  ['Git','https://github.com/git/git','Version control core (participating Outreachy community)'],
  ['Wikimedia Foundation','https://github.com/wikimedia','Open knowledge platforms & MediaWiki'],
  ['Apache Software Foundation','https://github.com/apache','Multi-project FOSS umbrella'],
  ['Wagtail','https://github.com/wagtail/wagtail','Python/Django CMS (historical Outreachy participant)'],
  ['Outreachy Communities Directory','https://www.outreachy.org/communities/','Browse Bioconductor, Debian, Linux Kernel, OpenStack & May 2027 communities (sign-ups Jan–Feb)']
].map(([name,repositories,notes]) => orgEntry('Outreachy',name,repositories,{
  profileLabel:'Outreachy',
  notes
}));

export const gsoc2026ListedOrganizations = [
  {
    "id": "webpack",
    "program": "Google Summer of Code",
    "name": "webpack",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "tardis-rt-collaboration",
    "program": "Google Summer of Code",
    "name": "TARDIS RT Collaboration",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "open-healthcare-network",
    "program": "Google Summer of Code",
    "name": "Open HealthCare Network",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "gprmax",
    "program": "Google Summer of Code",
    "name": "gprMax",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "d-language-foundation",
    "program": "Google Summer of Code",
    "name": "D Language Foundation",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "blender-foundation",
    "program": "Google Summer of Code",
    "name": "Blender Foundation",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "the-linux-foundation",
    "program": "Google Summer of Code",
    "name": "The Linux Foundation",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "drupal-association",
    "program": "Google Summer of Code",
    "name": "Drupal Association",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "metacall",
    "program": "Google Summer of Code",
    "name": "MetaCall",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "mdanalysis",
    "program": "Google Summer of Code",
    "name": "MDAnalysis",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "neovim",
    "program": "Google Summer of Code",
    "name": "Neovim",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "erofs-filesystem",
    "program": "Google Summer of Code",
    "name": "EROFS filesystem",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "kornia",
    "program": "Google Summer of Code",
    "name": "Kornia",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "fortran-lang",
    "program": "Google Summer of Code",
    "name": "Fortran-lang",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "open-genome-informatics",
    "program": "Google Summer of Code",
    "name": "Open Genome Informatics",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "52-north-spatial-information-research-gm",
    "program": "Google Summer of Code",
    "name": "52°North Spatial Information Research GmbH",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "llvm-compiler-infrastructure",
    "program": "Google Summer of Code",
    "name": "LLVM Compiler Infrastructure",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "r-project-for-statistical-computing",
    "program": "Google Summer of Code",
    "name": "R project for statistical computing",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "openelis-global",
    "program": "Google Summer of Code",
    "name": "OpenELIS Global",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "qemu",
    "program": "Google Summer of Code",
    "name": "QEMU",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "konflux",
    "program": "Google Summer of Code",
    "name": "Konflux",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "kotlin-foundation",
    "program": "Google Summer of Code",
    "name": "Kotlin Foundation",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "global-alliance-for-genomics-and-health",
    "program": "Google Summer of Code",
    "name": "Global Alliance for Genomics and Health",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "boa",
    "program": "Google Summer of Code",
    "name": "Boa",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "mllam",
    "program": "Google Summer of Code",
    "name": "MLLAM",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "the-libreswan-project",
    "program": "Google Summer of Code",
    "name": "The Libreswan Project",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "jenkins",
    "program": "Google Summer of Code",
    "name": "Jenkins",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "checkstyle",
    "program": "Google Summer of Code",
    "name": "checkstyle",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "the-ns-3-network-simulator-project",
    "program": "Google Summer of Code",
    "name": "The ns-3 Network Simulator Project",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "omegaup",
    "program": "Google Summer of Code",
    "name": "omegaUp",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "cuneiform-digital-library-initiative-cdl",
    "program": "Google Summer of Code",
    "name": "Cuneiform Digital Library Initiative (CDLI)",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "open-science-initiative-for-perfusion-im",
    "program": "Google Summer of Code",
    "name": "Open Science Initiative for Perfusion Imaging",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "accord-project",
    "program": "Google Summer of Code",
    "name": "Accord Project",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "libssh",
    "program": "Google Summer of Code",
    "name": "libssh",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "liquid-galaxy-project",
    "program": "Google Summer of Code",
    "name": "Liquid Galaxy project",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "joplin",
    "program": "Google Summer of Code",
    "name": "Joplin",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "grame",
    "program": "Google Summer of Code",
    "name": "GRAME",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "openafs",
    "program": "Google Summer of Code",
    "name": "OpenAFS",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "metasploit",
    "program": "Google Summer of Code",
    "name": "Metasploit",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "librecube-initiative",
    "program": "Google Summer of Code",
    "name": "LibreCube Initiative",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "stdlib",
    "program": "Google Summer of Code",
    "name": "stdlib",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "mariadb",
    "program": "Google Summer of Code",
    "name": "MariaDB",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "free-and-open-source-silicon-foundation",
    "program": "Google Summer of Code",
    "name": "Free and Open Source Silicon Foundation",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "openwisp",
    "program": "Google Summer of Code",
    "name": "OpenWISP",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "brl-cad",
    "program": "Google Summer of Code",
    "name": "BRL-CAD",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "c2si",
    "program": "Google Summer of Code",
    "name": "C2SI",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "humanai",
    "program": "Google Summer of Code",
    "name": "HumanAI",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "lablua",
    "program": "Google Summer of Code",
    "name": "LabLua",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "nixos-foundation",
    "program": "Google Summer of Code",
    "name": "NixOS Foundation",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "sagemath",
    "program": "Google Summer of Code",
    "name": "SageMath",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "oppia-foundation",
    "program": "Google Summer of Code",
    "name": "Oppia Foundation",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "kubeflow",
    "program": "Google Summer of Code",
    "name": "Kubeflow",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "gnu-mailman",
    "program": "Google Summer of Code",
    "name": "GNU Mailman",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "moganlab",
    "program": "Google Summer of Code",
    "name": "MoganLab",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "deepchem",
    "program": "Google Summer of Code",
    "name": "DeepChem",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "geomscale",
    "program": "Google Summer of Code",
    "name": "GeomScale",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "the-p4-language-consortium",
    "program": "Google Summer of Code",
    "name": "The P4 Language Consortium",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "scummvm",
    "program": "Google Summer of Code",
    "name": "ScummVM",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "gambit-the-package-for-computation-in-ga",
    "program": "Google Summer of Code",
    "name": "Gambit: The package for computation in game theory",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "qc-devs",
    "program": "Google Summer of Code",
    "name": "QC-Devs",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "gnu-image-manipulation-program-gimp",
    "program": "Google Summer of Code",
    "name": "GNU Image Manipulation Program (GIMP)",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "jitsi",
    "program": "Google Summer of Code",
    "name": "Jitsi",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "qubes-os",
    "program": "Google Summer of Code",
    "name": "Qubes OS",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "python-software-foundation",
    "program": "Google Summer of Code",
    "name": "Python Software Foundation",
    "repositories": [],
    "profileLabel": "GSoC 2026",
    "notes": "Repo: typeshed (python/typeshed)"
  },
  {
    "id": "learning-unlimited",
    "program": "Google Summer of Code",
    "name": "Learning Unlimited",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "fossology",
    "program": "Google Summer of Code",
    "name": "FOSSology",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "wagtail-gsoc-2026",
    "program": "Google Summer of Code",
    "name": "Wagtail",
    "repositories": [],
    "profileLabel": "GSoC 2026"
  },
  {
    "id": "layer5-sistent-gsoc-2026",
    "program": "Google Summer of Code",
    "name": "Layer5 (Sistent)",
    "repositories": [],
    "profileLabel": "GSoC 2026",
    "notes": "Repo: sistent (Layer5)"
  }
];

export const sob2026ListedOrganizations = [
  {
    "id": "asmap-sob-2026",
    "program": "Summer of Bitcoin",
    "name": "asmap",
    "repositories": [],
    "profileLabel": "SoB 2026"
  },
  {
    "id": "bdk-sob-2026",
    "program": "Summer of Bitcoin",
    "name": "BDK",
    "repositories": [],
    "profileLabel": "SoB 2026"
  },
  {
    "id": "bitcoin-core-sob-2026",
    "program": "Summer of Bitcoin",
    "name": "Bitcoin Core",
    "repositories": [],
    "profileLabel": "SoB 2026"
  },
  {
    "id": "contextvm-sob-2026",
    "program": "Summer of Bitcoin",
    "name": "ContextVM",
    "repositories": [],
    "profileLabel": "SoB 2026"
  },
  {
    "id": "cove-sob-2026",
    "program": "Summer of Bitcoin",
    "name": "Cove",
    "repositories": [],
    "profileLabel": "SoB 2026"
  },
  {
    "id": "demand-sob-2026",
    "program": "Summer of Bitcoin",
    "name": "Demand",
    "repositories": [],
    "profileLabel": "SoB 2026"
  },
  {
    "id": "fedimint-sob-2026",
    "program": "Summer of Bitcoin",
    "name": "Fedimint",
    "repositories": [],
    "profileLabel": "SoB 2026"
  },
  {
    "id": "floresta-sob-2026",
    "program": "Summer of Bitcoin",
    "name": "Floresta",
    "repositories": [],
    "profileLabel": "SoB 2026"
  },
  {
    "id": "flotilla-sob-2026",
    "program": "Summer of Bitcoin",
    "name": "Flotilla",
    "repositories": [],
    "profileLabel": "SoB 2026"
  },
  {
    "id": "formstr-sob-2026",
    "program": "Summer of Bitcoin",
    "name": "Formstr",
    "repositories": [],
    "profileLabel": "SoB 2026"
  },
  {
    "id": "krux-sob-2026",
    "program": "Summer of Bitcoin",
    "name": "Krux",
    "repositories": [],
    "profileLabel": "SoB 2026"
  },
  {
    "id": "nostr-components-sob-2026",
    "program": "Summer of Bitcoin",
    "name": "Nostr Components",
    "repositories": [],
    "profileLabel": "SoB 2026"
  },
  {
    "id": "nostream-sob-2026",
    "program": "Summer of Bitcoin",
    "name": "nostream",
    "repositories": [],
    "profileLabel": "SoB 2026"
  },
  {
    "id": "smite-sob-2026",
    "program": "Summer of Bitcoin",
    "name": "smite",
    "repositories": [],
    "profileLabel": "SoB 2026"
  },
  {
    "id": "mostro-p2p-sob-2026",
    "program": "Summer of Bitcoin",
    "name": "MostroP2P",
    "repositories": [],
    "profileLabel": "Not on SoB 2026 list",
    "notes": "Bitcoin/Nostr project; not on the 2026 Summer of Bitcoin list. Repos: mostro-cli, mostro-push-server"
  }
];

export const programOrganizations = [...gsocOrganizations,...gsoc2026ListedOrganizations,...lfxOrganizations,...sobOrganizations,...sob2026ListedOrganizations,...mlhOrganizations,...outreachyOrganizations];

for (const org of programOrganizations) {
  const owners = ownersFor(org);
  if (owners.length) org.owner = owners.join(', ');
  // Keep only GitHub or GitLab repository links; then add the organisation's GitHub page when it is confirmed.
  org.repositories = (org.repositories || []).filter(u => /github\.com|gitlab\.com/.test(u));
  if (!org.repositories.length && githubOrgs[org.name]) org.repositories = ['https://github.com/' + githubOrgs[org.name]];
}

// Team ownership for the open-source column.
// Each organisation has one owner per programme. Owners are real people on the team,
// each working from their own accounts. Ownership is not a PR target.
// GSoC: 18 people (P1-P18). Summer of Bitcoin: 18 people (P1-P18).
// P17 and P18 in GSoC, and P13-P18 in Summer of Bitcoin, handle team operations and review.

export const gsocOwnership = {
  'GSoC P1': ['Ruby','webpack','TARDIS RT Collaboration','Open HealthCare Network','gprMax','D Language Foundation'],
  'GSoC P2': ['Blender Foundation','The Linux Foundation','Invesalius','Drupal Association','MetaCall','MDAnalysis'],
  'GSoC P3': ['cBioPortal for Cancer Genomics','Neovim','The Mifos Initiative','EROFS filesystem','Kornia'],
  'GSoC P4': ['Fortran-lang','Open Genome Informatics','52°North Spatial Information Research GmbH','Wagtail','LLVM Compiler Infrastructure'],
  'GSoC P5': ['R project for statistical computing','Open Technologies Alliance - GFOSS','OpenELIS Global','KubeVirt','Alaska'],
  'GSoC P6': ['QEMU','Konflux','Kotlin Foundation','Global Alliance for Genomics and Health','Boa'],
  'GSoC P7': ['MLLAM','CERN-HSF','The Libreswan Project','Jenkins','checkstyle'],
  'GSoC P8': ['The ns-3 Network Simulator Project','omegaUp','PEcAn Project','Cuneiform Digital Library Initiative (CDLI)','Open Science Initiative for Perfusion Imaging'],
  'GSoC P9': ['Accord Project','libssh','Liquid Galaxy project','Joplin','GRAME'],
  'GSoC P10': ['OpenAFS','Metasploit','LibreCube Initiative','JSON Schema','stdlib'],
  'GSoC P11': ['MariaDB','Free and Open Source Silicon Foundation','OpenWISP','BRL-CAD','Sugar Labs'],
  'GSoC P12': ['C2SI','HumanAI','LabLua','NixOS Foundation','SageMath'],
  'GSoC P13': ['OpenVINO Toolkit','Oppia Foundation','Kubeflow','Open Transit Software Foundation','GNU Mailman'],
  'GSoC P14': ['MoganLab','DeepChem','GeomScale','The P4 Language Consortium','OWASP Foundation'],
  'GSoC P15': ['ScummVM','Gambit: The package for computation in game theory','QC-Devs','GNU Image Manipulation Program (GIMP)','OpenMS Inc'],
  'GSoC P16': ['Jitsi','Qubes OS','Python Software Foundation','Learning Unlimited','FOSSology'],
  'GSoC P17': [],
  'GSoC P18': [],
};

export const sobOwnership = {
  'SoB P1': ['SeedSigner'],
  'SoB P2': ['Stable Channels'],
  'SoB P3': ['Coinswap'],
  'SoB P4': ['Shopstr'],
  'SoB P5': ['Braidpool'],
  'SoB P6': ['VLS (Validating Lightning Signer)'],
  'SoB P7': ['JAM (JoinMarket)'],
  'SoB P8': ['Kern'],
  'SoB P9': ['hoytech/strfry'],
  'SoB P10': ['Bitcoin Fuzz'],
  'SoB P11': ['Bitcoin Design Community'],
  'SoB P12': ['Unchained'],
  'SoB P13': [], 'SoB P14': [], 'SoB P15': [], 'SoB P16': [], 'SoB P17': [], 'SoB P18': [],
};

// Name aliases for organisations already in the repo under a shorter name.
const aliases = {
  'cBioPortal for Cancer Genomics': 'cBioPortal',
  'The Mifos Initiative': 'Mifos Initiative',
  'OWASP Foundation': 'OWASP',
  'OpenMS Inc': 'OpenMS',
  'Invesalius': 'InVesalius',
  'InVesalius': 'Invesalius',
  'cBioPortal': 'cBioPortal for Cancer Genomics',
  'Mifos Initiative': 'The Mifos Initiative',
  'OWASP': 'OWASP Foundation',
  'OpenMS': 'OpenMS Inc',
};

export function ownerFor(org) {
  const candidates = [org.name, aliases[org.name]].filter(Boolean);
  for (const [owner, names] of Object.entries(program(org) === 'Summer of Bitcoin' ? sobOwnership : gsocOwnership)) {
    if (names.some(n => candidates.includes(n))) return owner;
  }
  return null;
}

function program(org) {
  return org.program;
}

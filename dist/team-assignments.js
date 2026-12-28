// Team ownership for the open-source column.
// Every person on each programme team owns at least one organisation.
// GSoC: 18 people. Vijay and Sasikala hold niche organisations chosen from their resumes;
// the other 16 people are randomly assigned all 85 organisations (some repeat).
// Summer of Bitcoin: Vijay and Sasikala hold niche organisations chosen from their resumes;
// the other 16 people are randomly assigned all 27 organisations (some repeat).
// Ownership is a responsibility for triage and claimed issues, not a PR target.

export const gsocOwnership = {
  "GSoC Vijay": ["MoganLab", "Cuneiform Digital Library Initiative (CDLI)", "OpenELIS Global", "Global Alliance for Genomics and Health", "Open Science Initiative for Perfusion Imaging"],
  "GSoC Sasikala": ["SageMath", "GeomScale", "Gambit: The package for computation in game theory", "R project for statistical computing", "stdlib"],
  "GSoC P1": ["D Language Foundation", "OpenAFS", "The Libreswan Project", "FOSSology", "Gambit: The package for computation in game theory", "libssh"],
  "GSoC P2": ["MariaDB", "Blender Foundation", "gprMax", "Alaska", "Joplin", "Ruby"],
  "GSoC P3": ["cBioPortal for Cancer Genomics", "Konflux", "Open HealthCare Network", "Cuneiform Digital Library Initiative (CDLI)", "C2SI", "Open Science Initiative for Perfusion Imaging"],
  "GSoC P4": ["The P4 Language Consortium", "omegaUp", "OpenVINO Toolkit", "R project for statistical computing", "Qubes OS", "MoganLab"],
  "GSoC P5": ["KubeVirt", "Open Transit Software Foundation", "LibreCube Initiative", "Stellar Group - HPX", "Oppia Foundation", "OpenELIS Global"],
  "GSoC P6": ["Sugar Labs", "QEMU", "LabLua", "checkstyle", "Open Technologies Alliance - GFOSS"],
  "GSoC P7": ["The Mifos Initiative", "GNU Mailman", "Free and Open Source Silicon Foundation", "Invesalius", "Drupal Association"],
  "GSoC P8": ["Layer5 (Sistent)", "EROFS filesystem", "Learning Unlimited", "stdlib", "PEcAn Project"],
  "GSoC P9": ["MLLAM", "Global Alliance for Genomics and Health", "Tiled", "OpenWISP", "DeepChem"],
  "GSoC P10": ["Open Genome Informatics", "Kotlin Foundation", "Boa", "Kornia", "The ns-3 Network Simulator Project"],
  "GSoC P11": ["Metasploit", "Kubeflow", "Jitsi", "OpenMS Inc", "Fortran-lang"],
  "GSoC P12": ["MetaCall", "QC-Devs", "GRAME", "GNU Image Manipulation Program (GIMP)", "Python Software Foundation"],
  "GSoC P13": ["Liquid Galaxy project", "The Linux Foundation", "Wagtail", "Jenkins", "CERN-HSF"],
  "GSoC P14": ["TARDIS RT Collaboration", "SageMath", "52°North Spatial Information Research GmbH", "ScummVM", "webpack"],
  "GSoC P15": ["MDAnalysis", "JSON Schema", "Accord Project", "GeomScale", "LLVM Compiler Infrastructure"],
  "GSoC P16": ["NixOS Foundation", "OWASP Foundation", "BRL-CAD", "HumanAI", "Neovim"],
};

export const sobOwnership = {
  "SoB Vijay": ["Bitcoin Design", "Nostr Components", "Flotilla", "Formstr"],
  "SoB Sasikala": ["Floresta", "Bitcoin-Fuzz", "smite", "Coinswap"],
  "SoB P1": ["Fedimint", "Cove"],
  "SoB P2": ["Coinswap", "braidpool"],
  "SoB P3": ["Krux", "ContextVM"],
  "SoB P4": ["Flotilla", "smite"],
  "SoB P5": ["strfry", "VLS"],
  "SoB P6": ["SeedSigner", "Formstr"],
  "SoB P7": ["Jam", "asmap"],
  "SoB P8": ["Stable Channels", "Kern"],
  "SoB P9": ["MostroP2P", "Nostr Components"],
  "SoB P10": ["BDK", "Bitcoin-Fuzz"],
  "SoB P11": ["Floresta", "Demand"],
  "SoB P12": ["nostream"],
  "SoB P13": ["Bitcoin Design"],
  "SoB P14": ["Shopstr"],
  "SoB P15": ["Bitcoin Core"],
  "SoB P16": ["Unchained"],
};

// Name aliases between the official lists and names already in the repo.
export const aliases = {
  'cBioPortal for Cancer Genomics': 'cBioPortal',
  'cBioPortal': 'cBioPortal for Cancer Genomics',
  'The Mifos Initiative': 'Mifos Initiative',
  'Mifos Initiative': 'The Mifos Initiative',
  'OWASP Foundation': 'OWASP',
  'OWASP': 'OWASP Foundation',
  'OpenMS Inc': 'OpenMS',
  'OpenMS': 'OpenMS Inc',
  'Invesalius': 'InVesalius',
  'InVesalius': 'Invesalius',
  'Bitcoin Design': 'Bitcoin Design Community',
  'Bitcoin Design Community': 'Bitcoin Design',
  'Bitcoin-Fuzz': 'Bitcoin Fuzz',
  'Bitcoin Fuzz': 'Bitcoin-Fuzz',
  'braidpool': 'Braidpool',
  'Braidpool': 'braidpool',
  'Jam': 'JAM (JoinMarket)',
  'JAM (JoinMarket)': 'Jam',
  'strfry': 'hoytech/strfry',
  'hoytech/strfry': 'strfry',
  'VLS': 'VLS (Validating Lightning Signer)',
  'VLS (Validating Lightning Signer)': 'VLS',
};

// GitHub organisation logins checked against GitHub search. Orgs without a confirmed login are left out.
// GitHub organisation logins checked against GitHub search. Orgs without a confirmed login are left out.
export const githubOrgs = {
  "InVesalius": "invesalius",
  "Sugar Labs": "sugarlabs",
  "OWASP": "OWASP",
  "Mifos Initiative": "openMF",
  "Ruby": "ruby",
  "cBioPortal": "cBioPortal",
  "JSON Schema": "json-schema-org",
  "OpenVINO Toolkit": "openvinotoolkit",
  "PEcAn Project": "PecanProject",
  "Open Transit Software Foundation": "OneBusAway",
  "Open Technologies Alliance - GFOSS": "eellak",
  "CERN-HSF": "HSF",
  "KubeVirt": "kubevirt",
  "OpenMS": "OpenMS",
  "Tiled": "mapeditor",
  "Alaska": "uaanchorage",
  "Stellar Group - HPX": "STEllAR-GROUP",
  "webpack": "webpack",
  "gprMax": "gprMax",
  "MetaCall": "metacall",
  "MDAnalysis": "MDAnalysis",
  "Neovim": "neovim",
  "Kornia": "kornia",
  "Fortran-lang": "fortran-lang",
  "QEMU": "qemu",
  "Konflux": "konflux",
  "MLLAM": "mllam",
  "checkstyle": "checkstyle",
  "omegaUp": "omegaup",
  "libssh": "libssh",
  "Joplin": "joplin",
  "Metasploit": "metasploit",
  "stdlib": "stdlib",
  "MariaDB": "MariaDB",
  "OpenWISP": "openwisp",
  "BRL-CAD": "BRL-CAD",
  "SageMath": "sagemath",
  "Kubeflow": "kubeflow",
  "MoganLab": "MoganLab",
  "DeepChem": "deepchem",
  "GeomScale": "GeomScale",
  "ScummVM": "scummvm",
  "Gambit: The package for computation in game theory": "gambit",
  "QC-Devs": "QC-Devs",
  "Jitsi": "jitsi",
  "FOSSology": "fossology",
  "Wagtail": "wagtail",
  "Layer5 (Sistent)": "layer5io",
  "SeedSigner": "SeedSigner",
  "Stable Channels": "toneloc",
  "Coinswap": "citadel-tech",
  "Shopstr": "shopstr-eng",
  "Braidpool": "braidpool",
  "JAM (JoinMarket)": "joinmarket-webui",
  "hoytech/strfry": "hoytech",
  "Bitcoin Fuzz": "bitcoinfuzz",
  "Bitcoin Design Community": "BitcoinDesign",
  "Unchained": "caravan-bitcoin",
  "asmap": "asmap",
  "ContextVM": "ContextVM",
  "Fedimint": "fedimint",
  "Flotilla": "flotilla",
  "Krux": "krux",
  "MostroP2P": "MostroP2P",
  "Boa": "boa-dev",
  "GNU Mailman": "mailman",
  "Jenkins": "jenkinsci",
  "GRAME": "grame-cncm",
  "C2SI": "c2siorg",
  "HumanAI": "HumanAIGC",
  "LabLua": "labluapucrio",
  "Formstr": "formstr-hq",
  "VLS (Validating Lightning Signer)": "lightning-signer",
  "BDK": "bitcoindevkit",
  "Cove": "bitcoinppl",
  "Floresta": "vinteumorg",
  "Bitcoin Core": "bitcoin",
  "Python Software Foundation": "python",
  "Qubes OS": "QubesOS",
  "Blender Foundation": "blender",
  "Oppia Foundation": "oppia",
  "52°North Spatial Information Research GmbH": "52north",
  "TARDIS RT Collaboration": "tardis-sn",
  "Open HealthCare Network": "ohcnetwork",
  "D Language Foundation": "dlang",
  "The Linux Foundation": "linuxfoundation",
  "Drupal Association": "drupal",
  "EROFS filesystem": "erofs",
  "LLVM Compiler Infrastructure": "llvm",
  "R project for statistical computing": "r-project",
  "OpenELIS Global": "openelisglobal",
  "Kotlin Foundation": "KotlinFoundation",
  "Global Alliance for Genomics and Health": "ga4gh",
  "The Libreswan Project": "libreswan",
  "The ns-3 Network Simulator Project": "nsnam",
  "Cuneiform Digital Library Initiative (CDLI)": "cdli-gh",
  "Accord Project": "accordproject",
  "Open Science Initiative for Perfusion Imaging": "OSIPI",
  "Liquid Galaxy project": "LiquidGalaxy",
  "OpenAFS": "openafs",
  "LibreCube Initiative": "LibreCube",
  "Free and Open Source Silicon Foundation": "fossi-foundation",
  "NixOS Foundation": "NixOS",
  "The P4 Language Consortium": "p4lang",
  "GNU Image Manipulation Program (GIMP)": "GNOME",
  "Kern": "odudex",
  "smite": "lnfuzz",
  "Nostr Components": "saiy2k",
  "nostream": "cameri"
};

// All owners of an organisation, in table order (an organisation can be shared by several people).
export function ownersFor(org) {
  const candidates = [org.name, aliases[org.name]].filter(Boolean);
  const table = org.program === 'Summer of Bitcoin' ? sobOwnership : gsocOwnership;
  const owners = [];
  for (const [owner, names] of Object.entries(table)) {
    if (names.some(n => candidates.includes(n))) owners.push(owner);
  }
  return owners;
}

export function ownerFor(org) {
  const candidates = [org.name, aliases[org.name]].filter(Boolean);
  const table = org.program === 'Summer of Bitcoin' ? sobOwnership : gsocOwnership;
  for (const [owner, names] of Object.entries(table)) {
    if (names.some(n => candidates.includes(n))) return owner;
  }
  return null;
}

// Team ownership for the open-source column.
// Every person on each programme team owns at least one organisation.
// GSoC: 18 people, 82 organisations (10 people with 5, 8 people with 4).
// Summer of Bitcoin: 18 people, 26 organisations (8 people with 2, 10 people with 1).
// Ownership is a responsibility for triage and claimed issues, not a PR target.

export const gsocOwnership = {
  "GSoC P1": ["Ruby", "webpack", "TARDIS RT Collaboration", "Open HealthCare Network", "gprMax"],
  "GSoC P2": ["D Language Foundation", "Blender Foundation", "The Linux Foundation", "Invesalius", "Drupal Association"],
  "GSoC P3": ["MetaCall", "MDAnalysis", "cBioPortal for Cancer Genomics", "Neovim", "The Mifos Initiative"],
  "GSoC P4": ["EROFS filesystem", "Kornia", "Fortran-lang", "Open Genome Informatics", "52°North Spatial Information Research GmbH"],
  "GSoC P5": ["Wagtail", "LLVM Compiler Infrastructure", "R project for statistical computing", "Open Technologies Alliance - GFOSS", "OpenELIS Global"],
  "GSoC P6": ["KubeVirt", "Alaska", "QEMU", "Konflux", "Kotlin Foundation"],
  "GSoC P7": ["Global Alliance for Genomics and Health", "Boa", "MLLAM", "CERN-HSF", "The Libreswan Project"],
  "GSoC P8": ["Jenkins", "checkstyle", "The ns-3 Network Simulator Project", "omegaUp", "PEcAn Project"],
  "GSoC P9": ["Cuneiform Digital Library Initiative (CDLI)", "Open Science Initiative for Perfusion Imaging", "Accord Project", "libssh", "Liquid Galaxy project"],
  "GSoC P10": ["Joplin", "GRAME", "OpenAFS", "Metasploit", "LibreCube Initiative"],
  "GSoC P11": ["JSON Schema", "stdlib", "MariaDB", "Free and Open Source Silicon Foundation", "Tiled"],
  "GSoC P12": ["OpenWISP", "BRL-CAD", "Sugar Labs", "C2SI", "Layer5 (Sistent)"],
  "GSoC P13": ["HumanAI", "LabLua", "NixOS Foundation", "SageMath", "Stellar Group - HPX"],
  "GSoC P14": ["OpenVINO Toolkit", "Oppia Foundation", "Kubeflow", "Open Transit Software Foundation"],
  "GSoC P15": ["GNU Mailman", "MoganLab", "DeepChem", "GeomScale"],
  "GSoC P16": ["The P4 Language Consortium", "OWASP Foundation", "ScummVM", "Gambit: The package for computation in game theory"],
  "GSoC P17": ["QC-Devs", "GNU Image Manipulation Program (GIMP)", "OpenMS Inc", "Jitsi"],
  "GSoC P18": ["Qubes OS", "Python Software Foundation", "Learning Unlimited", "FOSSology"],
};

export const sobOwnership = {
  "SoB P1": ["asmap", "BDK"],
  "SoB P2": ["Bitcoin Core", "Bitcoin Design"],
  "SoB P3": ["Bitcoin-Fuzz", "braidpool"],
  "SoB P4": ["Coinswap", "ContextVM"],
  "SoB P5": ["Cove", "Demand"],
  "SoB P6": ["Fedimint", "Floresta"],
  "SoB P7": ["Flotilla", "Formstr"],
  "SoB P8": ["Jam", "Kern"],
  "SoB P9": ["Krux", "MostroP2P"],
  "SoB P10": ["Nostr Components"],
  "SoB P11": ["nostream"],
  "SoB P12": ["SeedSigner"],
  "SoB P13": ["Shopstr"],
  "SoB P14": ["smite"],
  "SoB P15": ["Stable Channels"],
  "SoB P16": ["strfry"],
  "SoB P17": ["VLS"],
  "SoB P18": ["Unchained"],
};

// Name aliases between the official lists and names already in the repo.
const aliases = {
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

export function ownerFor(org) {
  const candidates = [org.name, aliases[org.name]].filter(Boolean);
  const table = org.program === 'Summer of Bitcoin' ? sobOwnership : gsocOwnership;
  for (const [owner, names] of Object.entries(table)) {
    if (names.some(n => candidates.includes(n))) return owner;
  }
  return null;
}

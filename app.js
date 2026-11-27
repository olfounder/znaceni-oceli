// Evropské značení ocelí (EN 10027-1)
const PREVIEW_CODE = 'S235JR';

const state = {
  lang: 'cs',
  theme: 'dark',
  mode: 'decoder',
  code: '',
  // Základní vlastnosti: null = nevybráno, 'bad' = špatná, 'good' = dobrá
  traitFilters: {
    weldability: null,
    forgeability: null,
    corrosion: null,
    strength: null,
    machinability: null
  },
  genGroup: 'app',
  appCat: 'S',
  appYield: 235,
  appTough: 'JR',
  appExtras: [],
  appCond: '',
  cPct: 0.45,
  cSuffix: 'E',
  cCond: '',
  laC: 0.42,
  laEl1: 'Cr',
  laPct1: 1.0,
  laEl2: 'Mo',
  laPct2: 0.2,
  laCond: '',
  haC: 0.05,
  haEl1: 'Cr',
  haPct1: 18,
  haEl2: 'Ni',
  haPct2: 10,
  haCond: ''
};

const I18N = {
  cs: {
    title: 'Evropské značení ocelí',
    subtitleHtml: 'Open-source (<a href="https://github.com/olfounder/znaceni-oceli" target="_blank" rel="noopener noreferrer">GitHub</a>) • EN 10027-1 • Závazné parametry je nutné vždy ověřit',
    langSwitch: 'English',
    themeTitle: 'Přepnout světlý / tmavý motiv',
    tabDecoder: 'Značení → Vlastnosti',
    tabGenerator: 'Vlastnosti → Značení',
    inputLabel: 'Zadejte označení',
    inputPlaceholder: 'S235JR',
    presetsLabel: 'Běžně užívané oceli:',
    didYouMeanLabel: 'Měli jste na mysli:',
    traitFilterHeader: 'Vyberte požadované vlastnosti',
    badBtn: 'Špatná',
    goodBtn: 'Dobrá',
    noTraitMatch: 'Pro tuto kombinaci nebyla nalezena žádná vhodná ocel.',
    showInDecoder: 'Ukázat další vlastnosti',
    groupLabel: 'Skupina oceli',
    groups: {
      app: 'Ocel dle použití (S, P, L, E, B, H, D, T, M)',
      carbon: 'Nelegovaná uhlíková ocel (C)',
      lowalloy: 'Nízkolegovaná ocel (< 5 % přísad)',
      highalloy: 'Vysokolegovaná ocel (X, ≥ 5 % přísad)'
    },
    outputCaption: 'Sestavené EN značení',
    copy: 'Zkopírovat',
    copied: 'Zkopírováno do schránky',
    footer: 'Norma EN 10027-1 (označování ocelí)',
    githubLink: 'Zobrazit zdrojový kód na GitHubu',
    disclaimer: 'Vyloučení odpovědnosti: Veškeré informace, převody a sestavená označení uvedená v této aplikaci mají pouze informativní charakter a nenahrazují oficiální technické normy ani materiálové atesty. Provozovatel nenese žádnou právní ani hmotnou odpovědnost za případnou neúplnost, nepřesnost či škody vzniklé v důsledku použití těchto údajů v projekční, výrobní nebo obchodní praxi; závazné parametry je nutné vždy ověřit v příslušné platné normě EN.',
    standard: 'Norma',
    category: 'Skupina oceli',
    mechanical: 'Pevnost a houževnatost',
    extraProps: 'Doplňkové vlastnosti',
    typicalProps: 'Typické vlastnosti a chování',
    composition: 'Chemické složení',
    treatment: 'Stav dodání / tepelné zpracování',
    typicalUse: 'Typické použití',
    invalidTitle: 'Neexistující nebo přeházený zápis EN značení',
    invalidDesc: 'Zkontrolujte správné pořadí znaků dle EN 10027-1 (např. nejprve skupina S, poté mez kluzu 235, rázová práce JR, doplňkový znak H a nakonec stav dodání +N).',
    lblCat: 'Účel použití oceli',
    lblYield: 'Minimální mez kluzu (MPa)',
    lblTough: 'Teplota rázové zkoušky (vrubová houževnatost)',
    thermoNone: 'Bez zaručené rázové zkoušky',
    lblExtra: 'Doplňkové vlastnosti pro tuto skupinu',
    extraPlaceholder: 'Vyberte doplňkové vlastnosti...',
    lblCond: 'Stav dodání',
    lblCarbon: 'Obsah uhlíku (%)',
    lblCSuffix: 'Doplňkový symbol uhlíkové oceli',
    lblEl1: '1. legující prvek',
    lblPct1: 'Obsah 1. prvku (%)',
    lblEl2: '2. legující prvek',
    lblPct2: 'Obsah 2. prvku (%)'
  },
  en: {
    title: 'European Steel Designation',
    subtitleHtml: 'Open-source (<a href="https://github.com/olfounder/znaceni-oceli" target="_blank" rel="noopener noreferrer">GitHub</a>) • EN 10027-1 • Binding specifications must always be verified',
    langSwitch: 'Čeština',
    themeTitle: 'Toggle light / dark theme',
    tabDecoder: 'Designation → Properties',
    tabGenerator: 'Properties → Designation',
    inputLabel: 'Enter designation',
    inputPlaceholder: 'S235JR',
    presetsLabel: 'Commonly used steels:',
    didYouMeanLabel: 'Did you mean:',
    traitFilterHeader: 'Select desired properties (no selection shows all steels)',
    badBtn: 'Poor',
    goodBtn: 'Good',
    noTraitMatch: 'No steel in the catalog matches this exact combination of criteria. Try relaxing one of the filters.',
    showInDecoder: 'Show in properties',
    groupLabel: 'Steel group',
    groups: {
      app: 'Application steel (S, P, L, E, B, H, D, T, M)',
      carbon: 'Unalloyed carbon steel (C)',
      lowalloy: 'Low-alloy steel (< 5% alloying elements)',
      highalloy: 'High-alloy steel (X, ≥ 5% alloying elements)'
    },
    outputCaption: 'Assembled EN Designation',
    copy: 'Copy',
    copied: 'Copied to clipboard',
    footer: 'Standard EN 10027-1 (designation systems for steels)',
    githubLink: 'See source code on GitHub',
    disclaimer: 'Disclaimer: All information, conversions, and assembled designations provided in this application are for informational purposes only and do not replace official technical standards or material test certificates. The operator assumes no legal or financial liability for any incompleteness, inaccuracy, or damages resulting from the use of this data in design, manufacturing, or commercial practice; binding specifications must always be verified against the applicable valid EN standard.',
    standard: 'Standard',
    category: 'Steel group',
    mechanical: 'Strength & toughness',
    extraProps: 'Additional properties',
    typicalProps: 'Typical properties & behavior',
    composition: 'Chemical composition',
    treatment: 'Delivery condition / heat treatment',
    typicalUse: 'Typical applications',
    invalidTitle: 'Unrecognized or out-of-order EN designation',
    invalidDesc: 'Check the mandatory EN 10027-1 symbol order (e.g., category S first, then yield strength 235, impact grade JR, extra symbol H, and delivery condition +N at the end).',
    lblCat: 'Steel application category',
    lblYield: 'Minimum yield strength (MPa)',
    lblTough: 'Impact test temperature (notch toughness)',
    thermoNone: 'No guaranteed impact test',
    lblExtra: 'Additional symbols for this group',
    extraPlaceholder: 'Select additional symbols...',
    lblCond: 'Delivery condition (end suffix)',
    lblCarbon: 'Carbon content C (%)',
    lblCSuffix: 'Carbon steel additional symbol',
    lblEl1: '1st alloying element',
    lblPct1: '1st element content (%)',
    lblEl2: '2nd alloying element',
    lblPct2: '2nd element content (%)'
  }
};

// Běžně užívané oceli včetně ověřených matoucích a okrajových příkladů (S355J2+N, 42CrMo4, X5CrNi18-10, X2CrNiMo17-12-2, C45E, P265GH, S460ML)
const COMMON_PRESETS = [
  { code: 'S235JR', cs: 'Běžná konstrukční ocel', en: 'Standard structural steel' },
  { code: 'S355J2+N', cs: 'Pevná ocel s normalizačním žíháním', en: 'Normalized structural steel' },
  { code: 'P265GH', cs: 'Kotlový / tlakový plech', en: 'Boiler / pressure vessel plate' },
  { code: 'C45E', cs: 'Uhlíková ocel na hřídele', en: 'Carbon shaft steel' },
  { code: '42CrMo4', cs: 'Zušlechtěná ocel (4140)', en: 'Quenched & tempered steel' },
  { code: 'X5CrNi18-10', cs: 'Nerez 304 (potravinářská)', en: 'Stainless 304 (food grade)' },
  { code: 'X2CrNiMo17-12-2', cs: 'Kyselinovzdorná nerez 316L', en: 'Acid-resistant stainless 316L' }
];

// Základní vlastnosti s hovorovými termíny v závorce (Špatná / Dobrá)
const BASIC_TRAITS = [
  {
    key: 'weldability',
    cs: 'Svařitelnost',
    subCs: '(snadné spojování svarem bez praskání)',
    en: 'Weldability',
    subEn: '(easy welding without cracking)'
  },
  {
    key: 'forgeability',
    cs: 'Kujnost a tvářitelnost',
    subCs: '(kování za tepla, ohýbání a lisování)',
    en: 'Forgeability & formability',
    subEn: '(hot forging, bending & stamping)'
  },
  {
    key: 'corrosion',
    cs: 'Korozní odolnost',
    subCs: '(odolnost proti rezavění / nerez)',
    en: 'Corrosion resistance',
    subEn: '(rust resistance / stainless)'
  },
  {
    key: 'strength',
    cs: 'Pevnost a tvrdost',
    subCs: '(únosnost a odolnost proti opotřebení)',
    en: 'Strength & hardness',
    subEn: '(load capacity & wear resistance)'
  },
  {
    key: 'machinability',
    cs: 'Obrobitelnost',
    subCs: '(snadné soustružení a frézování)',
    en: 'Machinability',
    subEn: '(easy turning & milling)'
  }
];

// Katalog ocelí pro filtrování podle vlastností
const STEEL_CATALOG = [
  // --- Oceli podle použití (S, P, L, E, B, H, D, T, M) ---
  {
    code: 'S235JR',
    nameCs: 'Konstrukční ocel (S)',
    nameEn: 'Structural steel (S)',
    descCs: 'Běžná stavební a konstrukční ocel s dobrou svařitelností.',
    descEn: 'Standard structural steel with good weldability.',
    traits: { weldability: 'good', forgeability: 'good', corrosion: 'bad', strength: 'bad', machinability: 'good' }
  },
  {
    code: 'P265GH',
    nameCs: 'Ocel pro tlakové nádoby (P)',
    nameEn: 'Steel for pressure equipment (P)',
    descCs: 'Optimalizovaná pro použití za zvýšených teplot v tlakových nádobách a kotlích.',
    descEn: 'Optimized for elevated temperature service in pressure vessels and boilers.',
    traits: { weldability: 'good', forgeability: 'good', corrosion: 'bad', strength: 'good', machinability: 'good' }
  },
  {
    code: 'L245MB',
    nameCs: 'Ocel na potrubí / line pipe (L)',
    nameEn: 'Steel for line pipe (L)',
    descCs: 'Speciální ocel pro potrubní rozvody ropy, plynu a kapalin s vysokou spolehlivostí.',
    descEn: 'Specialized steel for oil, gas, and fluid pipelines with high reliability.',
    traits: { weldability: 'good', forgeability: 'good', corrosion: 'bad', strength: 'good', machinability: 'good' }
  },
  {
    code: 'E295',
    nameCs: 'Strojní konstrukční ocel (E)',
    nameEn: 'Machine construction steel (E)',
    descCs: 'Ocel určená pro všeobecné použití ve strojírenství s vyšší pevností.',
    descEn: 'Steel intended for general mechanical engineering use with higher strength.',
    traits: { weldability: 'good', forgeability: 'good', corrosion: 'bad', strength: 'good', machinability: 'good' }
  },
  {
    code: 'B500B',
    nameCs: 'Betonářská ocel (B)',
    nameEn: 'Reinforcing steel for concrete (B)',
    descCs: 'Žebírkovaná ocel pro vyztužování betonových konstrukcí, zajišťuje výbornou soudržnost.',
    descEn: 'Ribbed steel for reinforcing concrete structures, ensuring excellent bonding.',
    traits: { weldability: 'good', forgeability: 'bad', corrosion: 'bad', strength: 'good', machinability: 'bad' }
  },
  {
    code: 'H420LA',
    nameCs: 'Ocel s vysokou mezí kluzu pro tváření za studena (H)',
    nameEn: 'High yield strength steel for cold forming (H)',
    descCs: 'Plechová ocel s vysokou pevností vhodná pro ohýbání a náročné lisování v automotive.',
    descEn: 'High-strength sheet steel suitable for bending and demanding stamping in automotive.',
    traits: { weldability: 'good', forgeability: 'good', corrosion: 'bad', strength: 'good', machinability: 'good' }
  },
  {
    code: 'DC01',
    nameCs: 'Nízkouhlíková ocel pro ploché výrobky k tváření za studena (D)',
    nameEn: 'Flat product for cold forming (D)',
    descCs: 'Měkká a vysoce tvárná ocel na hluboké tažení plechů a lisované kryty.',
    descEn: 'Soft and highly ductile steel for deep drawing of sheets and stamped housings.',
    traits: { weldability: 'good', forgeability: 'good', corrosion: 'bad', strength: 'bad', machinability: 'good' }
  },
  {
    code: '22MnB5',
    nameCs: 'Ocel pro kalení za tepla / výkovky (B / H)',
    nameEn: 'Boron steel for press hardening (B)',
    descCs: 'Borová ocel určená pro lisování za tepla, po ochlazení dosahuje extrémní pevnosti.',
    descEn: 'Boron steel for press hardening, achieving extreme strength after rapid cooling.',
    traits: { weldability: 'bad', forgeability: 'good', corrosion: 'bad', strength: 'good', machinability: 'bad' }
  },
  {
    code: 'M270-50A',
    nameCs: 'Elektrotechnická ocel – magnetická (M)',
    nameEn: 'Electrical steel (M)',
    descCs: 'Křemíková ocel s definovanými magnetickými vlastnostmi pro rotory a statory motorů.',
    descEn: 'Silicon steel with defined magnetic properties for motor rotors and stators.',
    traits: { weldability: 'bad', forgeability: 'bad', corrosion: 'bad', strength: 'bad', machinability: 'bad' }
  },

  // --- Nelegovaná uhlíková ocel (C) ---
  {
    code: 'C10E',
    nameCs: 'Nízkouhlíková ocel (C)',
    nameEn: 'Unalloyed low-carbon steel (C)',
    descCs: 'Velmi měkká nelegovaná ocel vhodná k povrchovému kalení (cementaci) a ohýbání.',
    descEn: 'Very soft unalloyed steel suitable for case hardening and bending.',
    traits: { weldability: 'good', forgeability: 'good', corrosion: 'bad', strength: 'bad', machinability: 'good' }
  },
  {
    code: 'C35E',
    nameCs: 'Středně uhlíková ocel k zušlechťování (C)',
    nameEn: 'Unalloyed medium-carbon steel (C)',
    descCs: 'Poskytuje dobrý kompromis mezi pevností a houževnatostí po tepelném zpracování.',
    descEn: 'Provides a good balance between strength and toughness after heat treatment.',
    traits: { weldability: 'bad', forgeability: 'good', corrosion: 'bad', strength: 'good', machinability: 'good' }
  },
  {
    code: 'C45E',
    nameCs: 'Uhlíková ocel k zušlechťování (C)',
    nameEn: 'Unalloyed medium-carbon steel (C)',
    descCs: 'Nejrozšířenější uhlíková ocel pro hřídele, čepy a namáhané strojní součásti.',
    descEn: 'Most widely used carbon steel for shafts, pins, and stressed machine components.',
    traits: { weldability: 'bad', forgeability: 'good', corrosion: 'bad', strength: 'good', machinability: 'good' }
  },
  {
    code: 'C60E',
    nameCs: 'Vysokouhlíková ocel (C)',
    nameEn: 'Unalloyed high-carbon steel (C)',
    descCs: 'Vysoká tvrdost a elasticita po kalení, používá se na pružiny a jednoduché nástroje.',
    descEn: 'High hardness and elasticity after hardening, used for springs and simple tools.',
    traits: { weldability: 'bad', forgeability: 'good', corrosion: 'bad', strength: 'good', machinability: 'good' }
  },

  // --- Nízkolegovaná ocel (< 5 % přísad) ---
  {
    code: '16MnCr5',
    nameCs: 'Nízkolegovaná cementační ocel',
    nameEn: 'Low-alloy case hardening steel',
    descCs: 'Obsahuje mangan a chrom; ideální pro vysoce namáhaná ozubená kola a pastorky.',
    descEn: 'Contains manganese and chromium; ideal for heavily stressed gears and pinions.',
    traits: { weldability: 'good', forgeability: 'good', corrosion: 'bad', strength: 'good', machinability: 'good' }
  },
  {
    code: '18CrNiMo7-6',
    nameCs: 'Nízkolegovaná cementační ocel pro velká zatížení',
    nameEn: 'Low-alloy heavy-duty case hardening steel',
    descCs: 'Hluboká prokalitelnost, skvělá pro velké převodovky a větrné elektrárny.',
    descEn: 'Deep hardenability, great for large gearboxes and wind turbines.',
    traits: { weldability: 'good', forgeability: 'good', corrosion: 'bad', strength: 'good', machinability: 'good' }
  },
  {
    code: '42CrMo4',
    nameCs: 'Nízkolegovaná zušlechtěná ocel (Cr-Mo)',
    nameEn: 'Low-alloy quenched and tempered steel (Cr-Mo)',
    descCs: 'Obsahuje chrom a molybden, poskytuje vynikající pevnost a únavovou odolnost.',
    descEn: 'Contains chromium and molybdenum, providing excellent strength and fatigue resistance.',
    traits: { weldability: 'bad', forgeability: 'good', corrosion: 'bad', strength: 'good', machinability: 'bad' }
  },
  {
    code: '34CrNiMo6',
    nameCs: 'Nízkolegovaná vysoce pevná ocel (Cr-Ni-Mo)',
    nameEn: 'Low-alloy high-tensile steel (Cr-Ni-Mo)',
    descCs: 'Vysoká prokalitelnost a houževnatost v celém průřezu pro nejnamáhanější hřídele.',
    descEn: 'High hardenability and toughness throughout the cross-section for heavily stressed shafts.',
    traits: { weldability: 'bad', forgeability: 'good', corrosion: 'bad', strength: 'good', machinability: 'bad' }
  },
  {
    code: '50CrV4',
    nameCs: 'Nízkolegovaná pružinová ocel',
    nameEn: 'Low-alloy spring steel',
    descCs: 'Chrom-vanadiová ocel s vysokou mezí kluzu pro vysoce namáhané vinuté i listové pružiny.',
    descEn: 'Chromium-vanadium steel with high yield strength for heavily stressed coil and leaf springs.',
    traits: { weldability: 'bad', forgeability: 'good', corrosion: 'bad', strength: 'good', machinability: 'good' }
  },

  // --- Vysokolegovaná ocel (X, ≥ 5 % přísad) ---
  {
    code: 'X5CrNi18-10',
    nameCs: 'Vysoce legovaná austenitická nerezová ocel (AISI 304)',
    nameEn: 'High-alloy austenitic stainless steel (AISI 304)',
    descCs: 'Obsahuje kolem 18 % chromu a 10 % niklu; špičková odolnost proti korozi.',
    descEn: 'Contains approx. 18% chromium and 10% nickel; top-tier corrosion resistance.',
    traits: { weldability: 'good', forgeability: 'good', corrosion: 'good', strength: 'bad', machinability: 'bad' }
  },
  {
    code: 'X2CrNiMo17-12-2',
    nameCs: 'Vysoce legovaná kyselinovzdorná ocel (AISI 316L)',
    nameEn: 'High-alloy acid-resistant stainless steel (AISI 316L)',
    descCs: 'Obohacená o molybden, vynikající odolnost v agresivním a chloridovém prostředí.',
    descEn: 'Enriched with molybdenum, excellent resistance in aggressive and chloride environments.',
    traits: { weldability: 'good', forgeability: 'good', corrosion: 'good', strength: 'good', machinability: 'bad' }
  },
  {
    code: 'X6CrNiTi18-10',
    nameCs: 'Vysoce legovaná titanem stabilizovaná nerezová ocel (AISI 321)',
    nameEn: 'High-alloy titanium-stabilized stainless steel (AISI 321)',
    descCs: 'Stabilizovaná titanem proti mezikrystalové korozi při svařování a vysokých teplotách.',
    descEn: 'Stabilized with titanium against intergranular corrosion during welding and high temps.',
    traits: { weldability: 'good', forgeability: 'good', corrosion: 'good', strength: 'good', machinability: 'bad' }
  },
  {
    code: 'X210Cr12',
    nameCs: 'Vysoce legovaná ledburitická nástrojová ocel',
    nameEn: 'High-alloy ledeburitic tool steel',
    descCs: 'Obsahuje cca 12 % chromu, extrémní odolnost vůči abrazivnímu opotřebení a střižné nástroje.',
    descEn: 'Contains approx. 12% chromium, extreme resistance to abrasive wear for cutting tools.',
    traits: { weldability: 'bad', forgeability: 'bad', corrosion: 'bad', strength: 'good', machinability: 'bad' }
  },
  {
    code: 'X153CrMoV12',
    nameCs: 'Vysoce legovaná nástrojová ocel pro práci za studena',
    nameEn: 'High-alloy cold-work tool steel',
    descCs: 'Vysoký obsah chromu, molybdenu a vanadu pro řezné a lisovací nástroje s dlouhou životností.',
    descEn: 'High content of chromium, molybdenum, and vanadium for long-lasting cutting and forming tools.',
    traits: { weldability: 'bad', forgeability: 'bad', corrosion: 'bad', strength: 'good', machinability: 'bad' }
  },
  {
    code: 'X10CrAlSi7',
    nameCs: 'Vysoce legovaná žáruvzdorná ocel',
    nameEn: 'High-alloy heat-resistant steel',
    descCs: 'Legovaná hliníkem a křemíkem, odolává oxidaci a tvorbě okují při vysokých teplotách.',
    descEn: 'Alloyed with aluminum and silicon, resists oxidation and scaling at high temperatures.',
    traits: { weldability: 'good', forgeability: 'good', corrosion: 'good', strength: 'good', machinability: 'good' }
  }
]

const APP_CATEGORIES = {
  S: {
    cs: {
      name: 'Konstrukční ocel',
      props: 'Dobrá svařitelnost všemi běžnými metodami, zaručená mez kluzu a rázová houževnatost, dobrá tvářitelnost za studena.',
      use: 'Ocelové konstrukce, mosty, nosníky, duté profily, rámy strojů, svařované díly.'
    },
    en: {
      name: 'Structural steel',
      props: 'Good weldability by all standard processes, guaranteed minimum yield strength and notch toughness, good cold formability.',
      use: 'Building structures, bridges, beams, hollow sections, machine frames, welded assemblies.'
    }
  },
  P: {
    cs: {
      name: 'Ocel pro tlakové nádoby a kotle',
      props: 'Zaručené mechanické vlastnosti při zvýšených nebo nízkých teplotách, vysoká odolnost proti křehkému lomu a tečení (creepu).',
      use: 'Tlakové nádoby, parní kotle, výměníky tepla, tlakové potrubní systémy.'
    },
    en: {
      name: 'Pressure vessel steel',
      props: 'Guaranteed mechanical properties at elevated or low temperatures, high resistance to brittle fracture and creep.',
      use: 'Boilers, pressure vessels, heat exchangers, pressurized piping systems.'
    }
  },
  L: {
    cs: {
      name: 'Ocel pro potrubí (trubky)',
      props: 'Vysoká houževnatost, výborná svařitelnost obvodových svarů, odolnost proti šíření trhlin.',
      use: 'Dálková potrubí pro přepravu ropy, zemního plynu a vody.'
    },
    en: {
      name: 'Line pipe steel',
      props: 'High fracture toughness, excellent girth weldability, resistance to crack propagation.',
      use: 'Oil, natural gas, and water transmission pipelines.'
    }
  },
  E: {
    cs: {
      name: 'Ocel na strojní součásti',
      props: 'Vyšší pevnost a odolnost proti opotřebení; oproti S ocelím nemá zaručenou svařitelnost ani rázovou houževnatost.',
      use: 'Hřídele, čepy, klíny, tažené tyče, méně namáhaná ozubená kola.'
    },
    en: {
      name: 'Engineering steel',
      props: 'Higher strength and wear resistance; unlike S steels, weldability and impact energy are not guaranteed.',
      use: 'Shafts, pins, keys, cold-drawn bars, lightly loaded gears.'
    }
  },
  B: {
    cs: {
      name: 'Ocel pro betonářskou výztuž',
      props: 'Vysoká mez kluzu (typicky 500 MPa), žebírkový profil pro soudržnost s betonem, vysoká tažnost.',
      use: 'Železobetonové konstrukce, roxory, svařované kari sítě.'
    },
    en: {
      name: 'Reinforcing steel (rebar)',
      props: 'High yield strength (typically 500 MPa), ribbed surface for concrete bonding, high ductility.',
      use: 'Reinforced concrete structures, rebar, welded wire mesh.'
    }
  },
  H: {
    cs: {
      name: 'Ploché výrobky válcované za studena (vysokopevnostní)',
      props: 'Vysoká mez kluzu při zachování dobré lisovatelnosti a hlubokotažnosti za studena.',
      use: 'Karoserie automobilů, výztuhy, za studena lisované tenkostěnné profily.'
    },
    en: {
      name: 'Cold-rolled flat products (high strength)',
      props: 'High yield strength combined with good cold stamping and deep-drawing behavior.',
      use: 'Automotive body panels, structural reinforcements, cold-stamped sheet parts.'
    }
  },
  D: {
    cs: {
      name: 'Ploché výrobky pro tváření za studena',
      props: 'Mimořádně vysoká tažnost a tvářitelnost za studena (značení např. DC01–DC06).',
      use: 'Hlubokotažné výlisky, plechové kryty, spotřební průmysl.'
    },
    en: {
      name: 'Flat products for cold forming',
      props: 'Exceptionally high ductility and cold formability (e.g., DC01–DC06).',
      use: 'Deep-drawn stampings, sheet metal enclosures, appliances.'
    }
  },
  T: {
    cs: {
      name: 'Obalové oceli (pocínovaný / pochromovaný plech)',
      props: 'Tenké za studena válcované plechy s přesně definovanou tvrdostí a povrchovou ochranou.',
      use: 'Konzervy, nápojové plechovky, kovové obaly a uzávěry.'
    },
    en: {
      name: 'Packaging steels (tinplate / ECCS)',
      props: 'Thin cold-rolled strip with strictly controlled temper hardness and surface coating.',
      use: 'Food cans, aerosol cans, metal packaging and closures.'
    }
  },
  M: {
    cs: {
      name: 'Elektrotechnická ocel',
      props: 'Nízké měrné ztráty v magnetickém poli, vysoká magnetická permeabilita (obsah křemíku).',
      use: 'Jádra transformátorů, statory a rotory elektromotorů a generátorů.'
    },
    en: {
      name: 'Electrical steel',
      props: 'Low core loss in alternating magnetic fields, high magnetic permeability (silicon alloyed).',
      use: 'Transformer cores, electric motor and generator laminations.'
    }
  }
};

const CATEGORY_RULES = {
  S: {
    toughness: ['JR', 'J0', 'J2', 'K2'],
    extras: ['H', 'M', 'N', 'L', 'W', 'C', 'G2', 'O', 'P', 'Q', 'S', 'Z15', 'Z25', 'Z35'],
    conditions: ['', '+N', '+AR', '+M', '+QT']
  },
  P: {
    toughness: ['J0', 'J2'],
    extras: ['GH', 'NH', 'NL1', 'NL2', 'M', 'ML', 'T', 'B', 'S'],
    conditions: ['', '+N', '+AR', '+QT']
  },
  L: {
    toughness: ['J2'],
    extras: ['M', 'N', 'Q', 'S', 'O'],
    conditions: ['', '+N', '+M', '+QT']
  },
  E: {
    toughness: [],
    extras: ['C', 'G2'],
    conditions: ['', '+N', '+AR', '+C', '+QT', '+A']
  },
  B: {
    toughness: [],
    extras: ['A', 'B', 'C'],
    conditions: ['', '+AR', '+C']
  },
  H: {
    toughness: [],
    extras: ['LA', 'Y', 'B', 'D', 'M'],
    conditions: ['', '+C', '+A']
  },
  D: {
    toughness: [],
    extras: ['C', 'D', 'E'],
    conditions: ['', '+A', '+C']
  },
  T: {
    toughness: [],
    extras: ['H', 'S'],
    conditions: ['']
  },
  M: {
    toughness: [],
    extras: ['A', 'P', 'S'],
    conditions: ['']
  }
};

const TOUGHNESS_MAP = {
  JR: { temp: 20,  energy: 27, cs: 'Rázová práce 27 J při +20 °C (pokojová teplota)', en: 'Impact energy 27 J at +20 °C (room temperature)' },
  J0: { temp: 0,   energy: 27, cs: 'Rázová práce 27 J při 0 °C (bod mrazu)', en: 'Impact energy 27 J at 0 °C (freezing point)' },
  J2: { temp: -20, energy: 27, cs: 'Rázová práce 27 J při -20 °C (mráz)', en: 'Impact energy 27 J at -20 °C (sub-zero)' },
  J3: { temp: -30, energy: 27, cs: 'Rázová práce 27 J při -30 °C', en: 'Impact energy 27 J at -30 °C' },
  J4: { temp: -40, energy: 27, cs: 'Rázová práce 27 J při -40 °C', en: 'Impact energy 27 J at -40 °C' },
  J5: { temp: -50, energy: 27, cs: 'Rázová práce 27 J při -50 °C (hluboký mráz)', en: 'Impact energy 27 J at -50 °C (deep freeze)' },
  K2: { temp: -20, energy: 40, cs: 'Zvýšená rázová práce 40 J při -20 °C', en: 'Higher impact energy 40 J at -20 °C' },
  L2: { temp: -20, energy: 60, cs: 'Vysoká rázová práce 60 J při -20 °C', en: 'High impact energy 60 J at -20 °C' }
};

const EXTRA_SYMBOLS_MAP = {
  H:   { cs: 'Duté profily (trubky, jekly)', en: 'Hollow sections (structural tubes, RHS/CHS)' },
  M:   { cs: 'Termomechanicky válcováno (vyšší pevnost a svařitelnost)', en: 'Thermomechanically rolled (higher strength & weldability)' },
  T:   { cs: 'Trubky / tlakové trubky', en: 'Tubes / pressure tubes' },
  N:   { cs: 'Normalizačně žíháno nebo normalizačně válcováno', en: 'Normalized or normalized rolled' },
  L:   { cs: 'Pro nízké teploty (zaručená houževnatost v mrazu)', en: 'For low temperatures (guaranteed sub-zero toughness)' },
  G:   { cs: 'Uklidněná ocel', en: 'Killed steel' },
  G2:  { cs: 'Uklidněná ocel (bez neuklidněné oceli)', en: 'Killed steel (rimming steel not permitted)' },
  W:   { cs: 'Odolná proti atmosférické korozi (patinační ocel Corten)', en: 'Weather-resistant steel (weathering / Corten)' },
  C:   { cs: 'Vhodná pro tváření za studena (ohýbání, lisování)', en: 'Suitable for cold forming (bending, stamping)' },
  D:   { cs: 'Pro žárové pokovování ponorem (pozinkování)', en: 'For hot-dip metallic coating (galvanizing)' },
  E:   { cs: 'Pro smaltování', en: 'For enamelling' },
  F:   { cs: 'Pro kování', en: 'For forging' },
  K:   { cs: 'Pro výrobu řetězů', en: 'For chain making' },
  O:   { cs: 'Pro pobřežní konstrukce (offshore)', en: 'For offshore structures' },
  P:   { cs: 'Štětovnice / orientované zrno', en: 'Sheet piling / grain-oriented' },
  Q:   { cs: 'Zušlechtěno (kaleno a popuštěno)', en: 'Quenched and tempered' },
  R:   { cs: 'Pokojová teplota', en: 'Room temperature' },
  S:   { cs: 'Stavba lodí / jednoduché tlakové nádoby', en: 'Shipbuilding / simple pressure vessels' },
  A:   { cs: 'Třída tažnosti A (výztuž) / neorientované zrno', en: 'Ductility class A (rebar) / non-oriented grain' },
  B:   { cs: 'Třída tažnosti B (výztuž) / plynové láhve', en: 'Ductility class B (rebar) / gas cylinders' },
  LA:  { cs: 'Nízkolegovaná mikrolegovaná ocel', en: 'Low-alloy microalloyed steel' },
  Y:   { cs: 'Velmi nízký obsah uhlíku a dusíku (IF ocel)', en: 'Interstitial-free (IF) steel' },
  Z15: { cs: 'Odolnost proti lamelárnímu praskání (kontrakce min. 15 %)', en: 'Through-thickness ductility (min. 15% reduction of area)' },
  Z25: { cs: 'Odolnost proti lamelárnímu praskání (kontrakce min. 25 %)', en: 'Through-thickness ductility (min. 25% reduction of area)' },
  Z35: { cs: 'Odolnost proti lamelárnímu praskání (kontrakce min. 35 %)', en: 'Through-thickness ductility (min. 35% reduction of area)' },
  GH:  { cs: 'Zaručená pevnost za zvýšených teplot', en: 'Specified elevated temperature strength' },
  NH:  { cs: 'Normalizačně žíháno, pro zvýšené teploty', en: 'Normalized, for elevated temperatures' },
  NL:  { cs: 'Normalizačně žíháno, pro nízké teploty', en: 'Normalized, for low temperatures' },
  NL1: { cs: 'Normalizačně žíháno, pro nízké teploty (stupeň 1)', en: 'Normalized, for low temperatures (grade 1)' },
  NL2: { cs: 'Normalizačně žíháno, pro nízké teploty (stupeň 2)', en: 'Normalized, for low temperatures (grade 2)' },
  ML:  { cs: 'Termomechanicky válcováno, pro nízké teploty', en: 'Thermomechanically rolled, for low temperatures' },
  QL:  { cs: 'Zušlechtěno, pro nízké teploty', en: 'Quenched and tempered, for low temperatures' }
};

const CONDITION_MAP = {
  '':    { cs: 'Standardní stav dodání dle normy', en: 'Standard delivery condition' },
  '+N':  { cs: 'Normalizačně žíháno (jemnozrnné)', en: 'Normalized (refined grain structure)' },
  '+AR': { cs: 'Stav po válcování (bez tepelného zpracování)', en: 'As rolled (no subsequent heat treatment)' },
  '+M':  { cs: 'Termomechanicky válcováno', en: 'Thermomechanically rolled' },
  '+C':  { cs: 'Zpevněno tvářením za studena (taženo)', en: 'Cold work hardened (cold drawn)' },
  '+QT': { cs: 'Zušlechtěno (kaleno a popuštěno)', en: 'Quenched and tempered' },
  '+A':  { cs: 'Žíháno na měkko', en: 'Soft annealed' },
  '+SR': { cs: 'Žíháno ke snížení vnitřního pnutí', en: 'Stress relieved' },
  '+AT': { cs: 'Rozpouštěcí žíhání (austenitické oceli)', en: 'Solution annealed' }
};

const C_SUFFIX_MAP = {
  '':  { cs: 'Základní jakost', en: 'Standard quality' },
  'E': { cs: 'Zaručený max. obsah síry (ušlechtilá ocel)', en: 'Specified max. sulfur content (special steel)' },
  'R': { cs: 'Zaručené rozmezí obsahu síry (lepší obrobitelnost)', en: 'Specified sulfur range (improved machinability)' },
  'C': { cs: 'Vhodná pro tváření za studena (pěchování)', en: 'Suitable for cold forming (cold heading)' },
  'S': { cs: 'Pružinová ocel', en: 'Spring steel' },
  'U': { cs: 'Nástrojová ocel', en: 'Tool steel' },
  'D': { cs: 'Pro tažení drátu', en: 'For wire drawing' }
};

const ALLOY_FACTORS = {
  Cr: 4, Co: 4, Mn: 4, Ni: 4, Si: 4, W: 4,
  Al: 10, Be: 10, Cu: 10, Mo: 10, Nb: 10, Pb: 10, Ta: 10, Ti: 10, V: 10, Zr: 10,
  Ce: 100, N: 100, P: 100, S: 100,
  B: 1000
};

const ELEMENT_NAMES = {
  Cr: { cs: 'Chrom', en: 'Chromium' },
  Mn: { cs: 'Mangan', en: 'Manganese' },
  Ni: { cs: 'Nikl', en: 'Nickel' },
  Mo: { cs: 'Molybden', en: 'Molybdenum' },
  Si: { cs: 'Křemík', en: 'Silicon' },
  V:  { cs: 'Vanad', en: 'Vanadium' },
  W:  { cs: 'Wolfram', en: 'Tungsten' },
  Ti: { cs: 'Titan', en: 'Titanium' },
  Cu: { cs: 'Měď', en: 'Copper' },
  Al: { cs: 'Hliník', en: 'Aluminum' },
  Co: { cs: 'Kobalt', en: 'Cobalt' },
  Nb: { cs: 'Niob', en: 'Niobium' },
  B:  { cs: 'Bor', en: 'Boron' },
  S:  { cs: 'Síra', en: 'Sulfur' },
  P:  { cs: 'Fosfor', en: 'Phosphorus' },
  N:  { cs: 'Dusík', en: 'Nitrogen' }
};

// Svislý teploměr s barvou sloupce podle teploty (modrá pro mráz, oranžová/červená pro teplo), bez duplicitního popisu
function renderVerticalThermometerSVG(tempC) {
  const minT = -50;
  const maxT = 30;
  const clamped = Math.max(minT, Math.min(maxT, tempC));
  // Svislá osa: y=20 (-50 °C) až y=170 (+30 °C)
  const scaleStart = 170; // spodek (-50 °C)
  const scaleEnd = 25;    // vršek (+30 °C)
  
  const ratio = (clamped - minT) / (maxT - minT);
  const mercuryY = Math.round(scaleStart - ratio * (scaleStart - scaleEnd));
  const columnHeight = scaleStart - mercuryY;

  // Barva sloupce podle teploty
  let mercuryColor = '#2196f3'; // modrá pro záporné
  if (clamped > 0 && clamped <= 20) mercuryColor = '#ff9800'; // oranžová
  else if (clamped > 20) mercuryColor = '#e53935'; // červená

  const ticks = [-30, -20, -10, 0, 10, 20, 30];
  const ticksSvg = ticks.map(deg => {
    const ratioT = (deg - minT) / (maxT - minT);
    const ty = Math.round(scaleStart - ratioT * (scaleStart - scaleEnd));
    const isZero = deg === 0;
    const isActive = deg === clamped;
    return `
      <line x1="58" y1="${ty}" x2="${isZero ? 66 : 63}" y2="${ty}"
            stroke="${isActive ? 'var(--md-sys-color-primary)' : 'var(--md-sys-color-outline)'}"
            stroke-width="${isZero || isActive ? '2' : '1.2'}"/>
      <text x="52" y="${ty + 3.5}" font-family="Roboto Mono, monospace" font-size="9.5"
            font-weight="${isActive || isZero ? '700' : '400'}"
            fill="${isActive ? 'var(--md-sys-color-primary)' : 'var(--md-sys-color-on-surface-variant)'}"
            text-anchor="end">${deg > 0 ? '+' + deg : deg}°</text>
    `;
  }).join('');

  return `
    <div class="thermo-svg-wrap">
      <svg class="thermo-svg" viewBox="0 0 140 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Teploměr ${tempC} °C">
        ${ticksSvg}
        <!-- Skleněná svislá trubice -->
        <rect x="70" y="20" width="14" height="155" rx="7" fill="var(--md-sys-color-surface-container-highest)" stroke="var(--md-sys-color-outline)" stroke-width="1.5"/>
        <!-- Sloupec kapaliny -->
        <rect x="72" y="${mercuryY}" width="10" height="${columnHeight}" rx="4" fill="${mercuryColor}"/>
        <!-- Baňka teploměru dole -->
        <circle cx="77" cy="178" r="12" fill="${mercuryColor}" stroke="var(--md-sys-color-outline)" stroke-width="1.5"/>
        <circle cx="74" cy="175" r="3" fill="#ffffff" opacity="0.6"/>
        <!-- Zvýraznění aktivní hodnoty tečkou/ukazatelem v trubici -->
        <circle cx="77" cy="${mercuryY}" r="4.5" fill="#ffffff" stroke="${mercuryColor}" stroke-width="2"/>
      </svg>
    </div>
  `;
}

function parseAdditionalSuffixes(suffixStr) {
  if (!suffixStr) return { valid: true, toughness: null, extras: [] };
  let rem = suffixStr.toUpperCase();
  let toughness = null;
  const extras = [];

  const toughMatch = rem.match(/^(JR|J0|J2|J3|J4|J5|K2|L2)/);
  if (toughMatch) {
    const code = toughMatch[1];
    toughness = { code, ...TOUGHNESS_MAP[code] };
    rem = rem.slice(code.length);
  }

  if (/^(JR|J0|J2|J3|J4|J5|K2|L2)/.test(rem)) {
    return { valid: false, toughness: null, extras: [] };
  }

  while (rem.length > 0) {
    const threeCharMatch = rem.match(/^(NL1|NL2|Z15|Z25|Z35)/);
    const twoCharMatch = rem.match(/^(GH|NH|NL|ML|QL|G1|G2|LA)/);
    const numSuffixMatch = rem.match(/^([GZ])(\d{1,2})/);

    if (threeCharMatch) {
      const code = threeCharMatch[1];
      extras.push({ code, ...EXTRA_SYMBOLS_MAP[code] });
      rem = rem.slice(code.length);
    } else if (twoCharMatch) {
      const code = twoCharMatch[1];
      if (EXTRA_SYMBOLS_MAP[code]) {
        extras.push({ code, ...EXTRA_SYMBOLS_MAP[code] });
      }
      rem = rem.slice(code.length);
    } else if (numSuffixMatch) {
      const full = numSuffixMatch[0];
      const letter = numSuffixMatch[1];
      const base = EXTRA_SYMBOLS_MAP[letter];
      extras.push({
        code: full,
        cs: `${base.cs} (stupeň ${numSuffixMatch[2]})`,
        en: `${base.en} (grade ${numSuffixMatch[2]})`
      });
      rem = rem.slice(full.length);
    } else {
      const ch = rem[0];
      if (EXTRA_SYMBOLS_MAP[ch]) {
        extras.push({ code: ch, ...EXTRA_SYMBOLS_MAP[ch] });
      } else {
        return { valid: false, toughness: null, extras: [] };
      }
      rem = rem.slice(1);
    }
  }

  return { valid: true, toughness, extras };
}

function parseENCode(raw) {
  const effectiveRaw = (raw && raw.trim()) ? raw.trim() : PREVIEW_CODE;
  const code = effectiveRaw.replace(/\s+/g, '');
  if (!code) return null;

  // 1. Vysokolegovaná ocel (Skupina 2): X[C*100][Prvky][Čísla](+Stav)?
  const haMatch = code.match(/^X(\d{1,3})([A-Za-z]+)(\d+(?:-\d+)*)(\+[A-Z]+)?$/);
  if (haMatch) {
    const cVal = (parseInt(haMatch[1], 10) / 100).toFixed(2);
    const elems = haMatch[2].match(/[A-Z][a-z]?/g) || [];
    const nums = haMatch[3].split('-');
    const cond = (haMatch[4] || '').toUpperCase();
    if (elems.some(e => !ELEMENT_NAMES[e])) return null;
    if (cond && !CONDITION_MAP[cond]) return null;

    const isStainless = elems.includes('Cr') && parseFloat(nums[0] || '0') >= 10.5;
    const elDescCs = elems.map((el, i) => `${ELEMENT_NAMES[el].cs} (${el})${nums[i] ? ' ≈ ' + nums[i] + ' %' : ''}`).join(', ');
    const elDescEn = elems.map((el, i) => `${ELEMENT_NAMES[el].en} (${el})${nums[i] ? ' ≈ ' + nums[i] + '%' : ''}`).join(', ');

    return {
      standard: 'EN 10027-1 (Skupina 2 – Vysokolegované oceli)',
      toughnessInfo: null,
      tokens: [
        { titleCs: 'Vysokolegovaná ocel (≥ 5 % přísad)', titleEn: 'High-alloy steel (≥ 5% alloys)', sub: 'Značka X', variant: 'primary' },
        { titleCs: `Obsah uhlíku C ≈ ${cVal} %`, titleEn: `Carbon content C ≈ ${cVal}%`, sub: `Číslo ${haMatch[1]}`, variant: 'secondary' },
        { titleCs: elDescCs, titleEn: elDescEn, sub: haMatch[2] + haMatch[3], variant: 'tertiary' },
        ...(cond ? [{ titleCs: CONDITION_MAP[cond].cs, titleEn: CONDITION_MAP[cond].en, sub: `Přípona ${cond}`, variant: 'default' }] : [])
      ],
      category: { cs: 'Vysokolegovaná ocel (nerezová / nástrojová / žáropevná)', en: 'High-alloy steel (stainless / tool / heat-resistant)' },
      mechanical: {
        cs: 'Závisí na stavu dodání a tepelném zpracování (typicky mez kluzu Rp0,2 = 190–500 MPa)',
        en: 'Depends on delivery condition and heat treatment (typically Rp0.2 = 190–500 MPa)'
      },
      extraList: [],
      typicalProps: {
        cs: isStainless
          ? 'Vysoká korozní odolnost, dobrá svařitelnost i tvářitelnost, nemagnetická (u austenitických typů), obtížnější obrobitelnost.'
          : 'Vysoká tvrdost, odolnost proti opotřebení a stálost za vysokých teplot.',
        en: isStainless
          ? 'High corrosion resistance, good weldability and formability, non-magnetic (austenitic grades), lower machinability.'
          : 'High hardness, wear resistance, and strength retention at elevated temperatures.'
      },
      composition: {
        cs: `Uhlík C ≈ ${cVal} %, ${elDescCs}`,
        en: `Carbon C ≈ ${cVal}%, ${elDescEn}`
      },
      treatment: {
        cs: (CONDITION_MAP[cond] || { cs: 'Dle normy (často rozpouštěcí žíhání +AT)' }).cs,
        en: (CONDITION_MAP[cond] || { en: 'Standard (often solution annealed +AT)' }).en
      },
      use: {
        cs: isStainless
          ? 'Korozivzdorné (nerezové) aplikace, potravinářství, chemický průmysl, zdravotnictví.'
          : 'Vysoce namáhané nástroje, ventily, žáropevné a otěruvzdorné součásti.',
        en: isStainless
          ? 'Corrosion-resistant (stainless) applications, food processing, chemical & medical equipment.'
          : 'High-wear tools, valves, heat-resistant and abrasion-resistant components.'
      }
    };
  }

  // 2. Nelegovaná uhlíková ocel (Skupina 2): C[C*100][E|R|C|S|U|D]?(\+[A-Z]+)?
  const cMatch = code.match(/^C(\d{2,3})([ERCSUD])?(\+[A-Z]+)?$/i);
  if (cMatch) {
    const cVal = (parseInt(cMatch[1], 10) / 100).toFixed(2);
    const suf = (cMatch[2] || '').toUpperCase();
    const cond = (cMatch[3] || '').toUpperCase();
    if (cond && !CONDITION_MAP[cond]) return null;
    const sufInfo = C_SUFFIX_MAP[suf] || { cs: suf, en: suf };
    const highC = parseFloat(cVal) >= 0.35;

    return {
      standard: 'EN 10027-1 (Skupina 2 – Nelegované uhlíkové oceli)',
      toughnessInfo: null,
      tokens: [
        { titleCs: 'Nelegovaná uhlíková ocel', titleEn: 'Unalloyed carbon steel', sub: 'Značka C', variant: 'primary' },
        { titleCs: `Obsah uhlíku C ≈ ${cVal} %`, titleEn: `Carbon content C ≈ ${cVal}%`, sub: `Číslo ${cMatch[1]}`, variant: 'secondary' },
        ...(suf ? [{ titleCs: sufInfo.cs, titleEn: sufInfo.en, sub: `Symbol ${suf}`, variant: 'tertiary' }] : []),
        ...(cond ? [{ titleCs: CONDITION_MAP[cond].cs, titleEn: CONDITION_MAP[cond].en, sub: `Přípona ${cond}`, variant: 'default' }] : [])
      ],
      category: { cs: 'Nelegovaná uhlíková ocel k zušlechťování nebo cementování', en: 'Unalloyed carbon steel for quenching/tempering or case hardening' },
      mechanical: {
        cs: highC
          ? 'Vhodná ke kalení a popouštění (vyšší tvrdost a pevnost po zušlechtění)'
          : 'Nižší pevnost, dobrá svařitelnost a tvářitelnost (vhodná k cementování)',
        en: highC
          ? 'Suitable for quenching & tempering (higher hardness and strength)'
          : 'Lower strength, good weldability and formability (suitable for case hardening)'
      },
      extraList: [],
      typicalProps: {
        cs: highC
          ? 'Dobrá obrobitelnost a kujnost za tepla, omezená prokalitelnost, špatná svařitelnost bez předehřevu.'
          : 'Dobrá houževnatost jádra, snadné tváření za studena i za tepla, možnost povrchového nauhličení.',
        en: highC
          ? 'Good machinability and hot forgeability, limited hardenability, poor weldability without preheating.'
          : 'Tough core, easy cold and hot forming, suitable for surface carburizing.'
      },
      composition: {
        cs: `Průměrný obsah uhlíku C ≈ ${cVal} % (bez cílených legujících přísad)`,
        en: `Average carbon content C ≈ ${cVal}% (no intentional alloying additions)`
      },
      treatment: {
        cs: (CONDITION_MAP[cond] || { cs: 'Bez zvláštního tepelného zpracování' }).cs,
        en: (CONDITION_MAP[cond] || { en: 'No specific heat treatment specified' }).en
      },
      use: {
        cs: 'Hřídele, čepy, šrouby, ozubená kola, méně namáhané nástroje a strojní díly.',
        en: 'Shafts, pins, bolts, gears, general engineering and machine components.'
      }
    };
  }

  // 3. Nízkolegovaná ocel (Skupina 2): [C*100][Prvky][Čísla](\+[A-Z]+)?
  const laMatch = code.match(/^(\d{1,3})([A-Za-z]+)(\d+(?:-\d+)*)(\+[A-Z]+)?$/);
  if (laMatch) {
    const cVal = (parseInt(laMatch[1], 10) / 100).toFixed(2);
    const elems = laMatch[2].match(/[A-Z][a-z]?/g) || [];
    const nums = laMatch[3].split('-');
    const cond = (laMatch[4] || '').toUpperCase();
    if (elems.some(e => !ELEMENT_NAMES[e])) return null;
    if (cond && !CONDITION_MAP[cond]) return null;

    const elDescCs = elems.map((el, i) => {
      const factor = ALLOY_FACTORS[el] || 4;
      const name = ELEMENT_NAMES[el].cs;
      if (!nums[i]) return `${name} (${el})`;
      const pct = (parseFloat(nums[i]) / factor).toFixed(2).replace(/\.00$/, '');
      return `${name} (${el}) ≈ ${pct} %`;
    }).join(', ');

    const elDescEn = elems.map((el, i) => {
      const factor = ALLOY_FACTORS[el] || 4;
      const name = ELEMENT_NAMES[el].en;
      if (!nums[i]) return `${name} (${el})`;
      const pct = (parseFloat(nums[i]) / factor).toFixed(2).replace(/\.00$/, '');
      return `${name} (${el}) ≈ ${pct}%`;
    }).join(', ');

    return {
      standard: 'EN 10027-1 (Skupina 2 – Nízkolegované oceli)',
      toughnessInfo: null,
      tokens: [
        { titleCs: `Obsah uhlíku C ≈ ${cVal} %`, titleEn: `Carbon content C ≈ ${cVal}%`, sub: `Číslo ${laMatch[1]}`, variant: 'primary' },
        { titleCs: elDescCs, titleEn: elDescEn, sub: laMatch[2] + laMatch[3], variant: 'secondary' },
        ...(cond ? [{ titleCs: CONDITION_MAP[cond].cs, titleEn: CONDITION_MAP[cond].en, sub: `Přípona ${cond}`, variant: 'default' }] : [])
      ],
      category: { cs: 'Nízkolegovaná ušlechtilá ocel (< 5 % každého prvku)', en: 'Low-alloy special steel (< 5% of each alloying element)' },
      mechanical: {
        cs: 'Vysoká prokalitelnost, pevnost a houževnatost po zušlechtění nebo cementování',
        en: 'High hardenability, strength, and toughness after quenching/tempering or carburizing'
      },
      extraList: [],
      typicalProps: {
        cs: 'Výborný poměr pevnosti a houževnatosti po kalení a popouštění (+QT), dobrá kujnost za tepla, vysoká únavová pevnost, obtížnější svařitelnost.',
        en: 'Excellent strength-to-toughness ratio after quenching & tempering (+QT), good hot forgeability, high fatigue limit, requires preheating for welding.'
      },
      composition: {
        cs: `Uhlík C ≈ ${cVal} %; ${elDescCs}`,
        en: `Carbon C ≈ ${cVal}%; ${elDescEn}`
      },
      treatment: {
        cs: (CONDITION_MAP[cond] || { cs: 'Obvykle dodáváno ke zušlechtění (+QT) nebo cementování' }).cs,
        en: (CONDITION_MAP[cond] || { en: 'Usually supplied for quenching & tempering (+QT) or case hardening' }).en
      },
      use: {
        cs: 'Vysoce namáhané hřídele, ojnice, ozubená kola, nápravy, tlakové komponenty.',
        en: 'Heavily loaded shafts, connecting rods, gears, axles, high-stress mechanical parts.'
      }
    };
  }

  // 4. Ocel dle použití (Skupina 1): [S|P|L|E|B|H|D|T|M][MezKluzu][DoplňkovéSymboly](\+Stav)?
  const appMatch = code.match(/^([SPLEBHDTM])(\d{2,4})([A-Z0-9]*?)(\+[A-Z]+)?$/i);
  if (appMatch) {
    const cat = appMatch[1].toUpperCase();
    const yld = parseInt(appMatch[2], 10);
    const suffixRaw = (appMatch[3] || '').toUpperCase();
    const cond = (appMatch[4] || '').toUpperCase();
    const catInfo = APP_CATEGORIES[cat];
    if (!catInfo) return null;
    if (cond && !CONDITION_MAP[cond]) return null;

    const { valid, toughness, extras } = parseAdditionalSuffixes(suffixRaw);
    if (!valid) return null;

    const tokens = [
      { titleCs: catInfo.cs.name, titleEn: catInfo.en.name, sub: `Skupina ${cat}`, variant: 'primary' },
      { titleCs: `Minimální mez kluzu ${yld} MPa`, titleEn: `Minimum yield strength ${yld} MPa`, sub: `Hodnota ${yld}`, variant: 'secondary' }
    ];

    if (toughness) {
      tokens.push({ titleCs: toughness.cs, titleEn: toughness.en, sub: `Zkouška ${toughness.code}`, variant: 'tertiary' });
    }
    extras.forEach(ex => {
      tokens.push({ titleCs: ex.cs, titleEn: ex.en, sub: `Symbol ${ex.code}`, variant: 'default' });
    });
    if (cond) {
      tokens.push({ titleCs: CONDITION_MAP[cond].cs, titleEn: CONDITION_MAP[cond].en, sub: `Přípona ${cond}`, variant: 'default' });
    }

    return {
      standard: 'EN 10027-1 (Skupina 1 – Oceli dle použití a mechanických vlastností)',
      toughnessInfo: toughness,
      tokens,
      category: { cs: catInfo.cs.name, en: catInfo.en.name },
      mechanical: {
        cs: `Minimální mez kluzu ReH = ${yld} MPa` + (toughness ? `; ${toughness.cs.toLowerCase()}` : ''),
        en: `Minimum yield strength ReH = ${yld} MPa` + (toughness ? `; ${toughness.en.toLowerCase()}` : '')
      },
      extraList: extras,
      typicalProps: { cs: catInfo.cs.props, en: catInfo.en.props },
      composition: {
        cs: 'Nelegovaná nebo jemnozrnná mikrolegovaná ocel (nízký obsah C, zaručená svařitelnost)',
        en: 'Unalloyed or fine-grain microalloyed steel (low carbon, guaranteed weldability)'
      },
      treatment: {
        cs: (CONDITION_MAP[cond] || { cs: 'Standardní stav dodání dle výrobkové normy' }).cs,
        en: (CONDITION_MAP[cond] || { en: 'Standard delivery condition per product standard' }).en
      },
      use: { cs: catInfo.cs.use, en: catInfo.en.use }
    };
  }

  return null;
}

function suggestSimilarSteels(raw) {
  const clean = (raw || '').toUpperCase().replace(/[^A-Z0-9+]/g, '');
  if (!clean) return COMMON_PRESETS.slice(0, 4);

  const repaired = [];
  const nums = clean.match(/\d+/g) || [];
  const catMatch = clean.match(/[SPLEBHDTM]/);
  const toughMatch = clean.match(/(JR|J0|J2|K2)/);
  const condMatch = clean.match(/\+(N|AR|M|QT|C|A|AT)/);

  if (catMatch && nums.length > 0) {
    const yld = nums[0];
    const tStr = toughMatch ? toughMatch[1] : 'JR';
    const cStr = condMatch ? '+' + condMatch[1] : '';
    const extraH = clean.includes('H') && tStr !== 'GH' ? 'H' : '';
    const candidate = `${catMatch[0]}${yld}${tStr}${extraH}${cStr}`;
    if (parseENCode(candidate)) {
      repaired.push({ code: candidate, cs: 'Opravené pořadí značení', en: 'Corrected designation order' });
    }
  }

  if (clean.includes('CR') || clean.includes('MO')) {
    repaired.push({ code: '42CrMo4', cs: 'Zušlechtěná Cr-Mo ocel', en: 'Quenched & tempered Cr-Mo steel' });
  }
  if (clean.includes('NI') || clean.startsWith('X')) {
    repaired.push({ code: 'X5CrNi18-10', cs: 'Nerezová ocel 304', en: 'Stainless steel 304' });
  }
  if (clean.startsWith('C') || nums[0] === '45') {
    repaired.push({ code: 'C45E', cs: 'Uhlíková ocel C45E', en: 'Carbon steel C45E' });
  }

  const combined = [...repaired, ...COMMON_PRESETS];
  const unique = [];
  const seen = new Set();
  for (const item of combined) {
    if (!seen.has(item.code)) {
      seen.add(item.code);
      unique.push(item);
    }
    if (unique.length >= 5) break;
  }
  return unique;
}

function buildGeneratedCode() {
  if (state.genGroup === 'app') {
    const rules = CATEGORY_RULES[state.appCat] || { toughness: [], extras: [], conditions: [''] };
    const yld = Math.max(100, parseInt(state.appYield || 235, 10));
    const tough = rules.toughness.includes(state.appTough) ? state.appTough : '';
    const orderedExtras = rules.extras.filter(ex => (state.appExtras || []).includes(ex));
    const cond = rules.conditions.includes(state.appCond) ? state.appCond : '';
    return `${state.appCat}${yld}${tough}${orderedExtras.join('')}${cond}`;
  }
  if (state.genGroup === 'carbon') {
    const cNum = Math.max(1, Math.round(parseFloat(state.cPct || 0.45) * 100));
    return `C${cNum}${state.cSuffix}${state.cCond}`;
  }
  if (state.genGroup === 'lowalloy') {
    const cNum = Math.max(1, Math.round(parseFloat(state.laC || 0.42) * 100));
    const f1 = ALLOY_FACTORS[state.laEl1] || 4;
    const n1 = Math.max(1, Math.round(parseFloat(state.laPct1 || 1) * f1));
    let elems = state.laEl1;
    let nums = `${n1}`;
    if (state.laEl2 && state.laEl2 !== 'NONE' && parseFloat(state.laPct2) > 0) {
      const f2 = ALLOY_FACTORS[state.laEl2] || 4;
      const n2 = Math.max(1, Math.round(parseFloat(state.laPct2) * f2));
      elems += state.laEl2;
      nums += `-${n2}`;
    }
    return `${cNum}${elems}${nums}${state.laCond}`;
  }
  if (state.genGroup === 'highalloy') {
    const cNum = Math.max(1, Math.round(parseFloat(state.haC || 0.05) * 100));
    const n1 = Math.max(1, Math.round(parseFloat(state.haPct1 || 18)));
    let elems = state.haEl1;
    let nums = `${n1}`;
    if (state.haEl2 && state.haEl2 !== 'NONE' && parseFloat(state.haPct2) > 0) {
      const n2 = Math.max(1, Math.round(parseFloat(state.haPct2)));
      elems += state.haEl2;
      nums += `-${n2}`;
    }
    return `X${cNum}${elems}${nums}${state.haCond}`;
  }
  return PREVIEW_CODE;
}

// Funkce pro interaktivní propojení vlastnosti na generátor (vyhledání v druhé záložce)
function setupTraitLink(traitKey, traitVal) {
  state.traitFilters = {
    weldability: null,
    forgeability: null,
    corrosion: null,
    strength: null,
    machinability: null,
    [traitKey]: traitVal
  };
  switchMode('generator');
  renderTraitFilters();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderResultCard(parsed, containerEl) {
  const t = I18N[state.lang];
  const lang = state.lang;

  if (!parsed) {
    containerEl.innerHTML = `
      <div class="error-card">
        <span class="material-symbols-outlined">error</span>
        <div>
          <strong>${t.invalidTitle}</strong>
          <p style="font-size: 14px; margin-top: 4px;">${t.invalidDesc}</p>
        </div>
      </div>
    `;
    return;
  }

  const tokensHtml = parsed.tokens.map(tok => `
    <div class="token-badge token-badge--${tok.variant}">
      <span class="token-badge__title">${lang === 'cs' ? tok.titleCs : tok.titleEn}</span>
      <span class="token-badge__sub">${tok.sub}</span>
    </div>
  `).join('');

  const thermoWidgetHtml = parsed.toughnessInfo
    ? `<div class="decoder-widget" style="grid-column: 1 / -1; flex-direction: row; align-items: center; justify-content: space-between; gap: 20px;">
        <div>
          <span class="decoder-widget__label">${t.lblTough}</span>
          <div class="decoder-widget__value">${parsed.toughnessInfo[lang]}</div>
        </div>
        ${renderVerticalThermometerSVG(parsed.toughnessInfo.temp)}
      </div>`
    : '';

  const extraWidgetHtml = (parsed.extraList && parsed.extraList.length > 0)
    ? `<div class="decoder-widget">
        <span class="decoder-widget__label">${t.extraProps}</span>
        <div class="decoder-widget__value">${parsed.extraList.map(e => `${e[lang]} (${e.code})`).join(' • ')}</div>
      </div>`
    : '';

  containerEl.innerHTML = `
    <div class="m3-card m3-card--outlined">
      <div class="token-row">${tokensHtml}</div>
      <div class="decoder-widgets-grid">
        <div class="decoder-widget">
          <span class="decoder-widget__label">${t.standard}</span>
          <div class="decoder-widget__value">${parsed.standard}</div>
        </div>
        <div class="decoder-widget">
          <span class="decoder-widget__label">${t.category}</span>
          <div class="decoder-widget__value">${parsed.category[lang]}</div>
        </div>
        <div class="decoder-widget">
          <span class="decoder-widget__label">${t.mechanical}</span>
          <div class="decoder-widget__value">${parsed.mechanical[lang]}</div>
        </div>
        ${thermoWidgetHtml}
        ${extraWidgetHtml}
        <div class="decoder-widget">
          <span class="decoder-widget__label">${t.typicalProps}</span>
          <div class="decoder-widget__value">
            ${parsed.typicalProps[lang]} 
            <span class="decoder-widget__link" onclick="setupTraitLink('weldability', 'good')">[Svařitelnost]</span>
          </div>
        </div>
        <div class="decoder-widget">
          <span class="decoder-widget__label">${t.composition}</span>
          <div class="decoder-widget__value">${parsed.composition[lang]}</div>
        </div>
        <div class="decoder-widget">
          <span class="decoder-widget__label">${t.treatment}</span>
          <div class="decoder-widget__value">${parsed.treatment[lang]}</div>
        </div>
        <div class="decoder-widget">
          <span class="decoder-widget__label">${t.typicalUse}</span>
          <div class="decoder-widget__value">
            ${parsed.use[lang]}
            <span class="decoder-widget__link" onclick="setupTraitLink('strength', 'good')">[Pevnost]</span>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderPresetsOrSuggestions(isError) {
  const t = I18N[state.lang];
  const lang = state.lang;
  const labelEl = document.getElementById('presets-label');
  const wrap = document.getElementById('preset-chips');

  const list = isError ? suggestSimilarSteels(state.code) : COMMON_PRESETS;
  labelEl.textContent = isError ? t.didYouMeanLabel : t.presetsLabel;
  labelEl.classList.toggle('chips-section__label--warning', isError);

  wrap.innerHTML = list.map(p => `
    <button type="button" class="m3-chip" data-code="${p.code}">
      <span class="m3-chip__code">${p.code}</span>
      <span>${p[lang]}</span>
    </button>
  `).join('');

  wrap.querySelectorAll('.m3-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      state.code = chip.dataset.code;
      const codeInput = document.getElementById('code-input');
      codeInput.value = state.code;
      updateDecoderOutput();
    });
  });
}

function renderTraitFilters() {
  const t = I18N[state.lang];
  const lang = state.lang;
  const listWrap = document.getElementById('trait-filter-list');

  listWrap.innerHTML = BASIC_TRAITS.map(tr => {
    const val = state.traitFilters[tr.key];
    return `
      <div class="trait-row">
        <div>
          <span class="trait-row__label">${lang === 'cs' ? tr.cs : tr.en}</span>
          <span class="trait-row__sub">${lang === 'cs' ? tr.subCs : tr.subEn}</span>
        </div>
        <div class="trait-row__toggles">
          <button type="button" class="trait-toggle-btn ${val === 'bad' ? 'trait-toggle-btn--bad-active' : ''}" data-trait="${tr.key}" data-val="bad">${t.badBtn}</button>
          <button type="button" class="trait-toggle-btn ${val === 'good' ? 'trait-toggle-btn--good-active' : ''}" data-trait="${tr.key}" data-val="good">${t.goodBtn}</button>
        </div>
      </div>
    `;
  }).join('');

  listWrap.querySelectorAll('.trait-toggle-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const k = btn.dataset.trait;
      const v = btn.dataset.val;
      state.traitFilters[k] = state.traitFilters[k] === v ? null : v;
      renderTraitFilters();
      renderTraitMatches();
    });
  });

  renderTraitMatches();
}

function renderTraitMatches() {
  const t = I18N[state.lang];
  const lang = state.lang;
  const matchesWrap = document.getElementById('trait-matches');

  const activeEntries = Object.entries(state.traitFilters).filter(([, v]) => v !== null);
  const matched = STEEL_CATALOG.filter(steel =>
    activeEntries.every(([k, v]) => steel.traits[k] === v)
  );

  if (matched.length === 0) {
    matchesWrap.innerHTML = `
      <div class="empty-criteria-card">
        <span class="material-symbols-outlined">search_off</span>
        <span>${t.noTraitMatch}</span>
      </div>
    `;
    return;
  }

  matchesWrap.innerHTML = matched.map(steel => `
    <div class="trait-match-card">
      <div class="trait-match-card__info">
        <div class="trait-match-card__title">
          <span class="trait-match-card__code">${steel.code}</span>
          ${lang === 'cs' ? steel.nameCs : steel.nameEn}
        </div>
        <div class="trait-match-card__desc">${lang === 'cs' ? steel.descCs : steel.descEn}</div>
      </div>
      <button type="button" class="trait-match-card__btn" data-open-code="${steel.code}">${t.showInDecoder}</button>
    </div>
  `).join('');

  matchesWrap.querySelectorAll('[data-open-code]').forEach(btn => {
    btn.addEventListener('click', () => {
      const chosenCode = btn.dataset.openCode;
      state.code = chosenCode;
      const codeInput = document.getElementById('code-input');
      codeInput.value = chosenCode;
      switchMode('decoder');
      updateDecoderOutput();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
}

function renderGeneratorControls() {
  const t = I18N[state.lang];
  const lang = state.lang;
  const box = document.getElementById('gen-dynamic-controls');

  const getFilteredCondOpts = (allowedConds, selectedVal) => allowedConds.map(val => {
    const label = CONDITION_MAP[val] || { cs: val, en: val };
    return `<option value="${val}" ${selectedVal === val ? 'selected' : ''}>${val ? val + ' – ' : ''}${label[lang]}</option>`;
  }).join('');

  if (state.genGroup === 'app') {
    const rules = CATEGORY_RULES[state.appCat] || { toughness: [], extras: [], conditions: [''] };
    if (!rules.toughness.includes(state.appTough)) state.appTough = '';
    state.appExtras = (state.appExtras || []).filter(ex => rules.extras.includes(ex));
    if (!rules.conditions.includes(state.appCond)) state.appCond = '';

    const catOpts = Object.entries(APP_CATEGORIES).map(([k, v]) =>
      `<option value="${k}" ${state.appCat === k ? 'selected' : ''}>${v[lang].name} (${k})</option>`
    ).join('');

    const activeTemp = state.appTough && TOUGHNESS_MAP[state.appTough] ? TOUGHNESS_MAP[state.appTough].temp : 20;
    const activeToughDesc = state.appTough && TOUGHNESS_MAP[state.appTough]
      ? `${TOUGHNESS_MAP[state.appTough][lang]} (${state.appTough})`
      : t.thermoNone;

    const thermoFieldHtml = rules.toughness.length > 0
      ? `<div class="thermo-control-box">
          <div class="thermo-control-box__top">
            <span class="m3-field__label" style="margin:0;">${t.lblTough}</span>
            <span style="font-family:'Roboto Mono',monospace; font-size:13px; font-weight:700; color:var(--md-sys-color-primary);">${activeToughDesc}</span>
          </div>
          <div style="display:flex; flex-direction:column; align-items:center; gap:10px;">
            ${renderVerticalThermometerSVG(activeTemp)}
            <div class="thermo-presets">
              <button type="button" class="thermo-pill ${state.appTough === '' ? 'thermo-pill--active' : ''}" data-tough="">—</button>
              ${rules.toughness.map(k => {
                const info = TOUGHNESS_MAP[k];
                const degText = info.temp > 0 ? `+${info.temp} °C` : `${info.temp} °C`;
                return `<button type="button" class="thermo-pill ${state.appTough === k ? 'thermo-pill--active' : ''}" data-tough="${k}">${degText} (${info.energy} J • ${k})</button>`;
              }).join('')}
            </div>
          </div>
        </div>`
      : '';

    const selectedSummary = state.appExtras.length > 0
      ? state.appExtras.map(ex => EXTRA_SYMBOLS_MAP[ex] ? `${EXTRA_SYMBOLS_MAP[ex][lang]} (${ex})` : ex).join(', ')
      : t.extraPlaceholder;

    const extraOptionsHtml = rules.extras.map(ex => {
      const checked = state.appExtras.includes(ex) ? 'checked' : '';
      const desc = EXTRA_SYMBOLS_MAP[ex] ? EXTRA_SYMBOLS_MAP[ex][lang] : ex;
      return `
        <label class="m3-multiselect__option">
          <input type="checkbox" value="${ex}" ${checked} />
          <span><span class="m3-multiselect__opt-code">${ex}</span> – ${desc}</span>
        </label>
      `;
    }).join('');

    const extraFieldHtml = rules.extras.length > 0
      ? `<div class="m3-field">
          <label class="m3-field__label">${t.lblExtra}</label>
          <div class="m3-multiselect" id="extra-multiselect">
            <button type="button" class="m3-multiselect__trigger" aria-haspopup="listbox" aria-expanded="false">
              <span class="m3-multiselect__value ${state.appExtras.length === 0 ? 'm3-multiselect__value--placeholder' : ''}" id="extra-multiselect-text">${selectedSummary}</span>
              <span class="material-symbols-outlined">arrow_drop_down</span>
            </button>
            <div class="m3-multiselect__menu" role="listbox" aria-multiselectable="true">
              ${extraOptionsHtml}
            </div>
          </div>
        </div>`
      : '';

    const condFieldHtml = rules.conditions.length > 1
      ? `<div class="m3-field">
          <label class="m3-field__label" for="ctrl-app-cond">${t.lblCond}</label>
          <div class="m3-input-box">
            <select id="ctrl-app-cond" class="m3-input">${getFilteredCondOpts(rules.conditions, state.appCond)}</select>
          </div>
        </div>`
      : '';

    box.innerHTML = `
      <div class="m3-field">
        <label class="m3-field__label" for="ctrl-app-cat">${t.lblCat}</label>
        <div class="m3-input-box">
          <select id="ctrl-app-cat" class="m3-input">${catOpts}</select>
        </div>
      </div>
      <div class="m3-field">
        <label class="m3-field__label" for="ctrl-app-yield">${t.lblYield}</label>
        <div class="m3-input-box">
          <input id="ctrl-app-yield" type="number" step="5" min="150" max="1300" value="${state.appYield}" class="m3-input" />
        </div>
      </div>
      ${extraFieldHtml}
      ${condFieldHtml}
      ${thermoFieldHtml}
    `;

    document.getElementById('ctrl-app-cat').addEventListener('change', e => {
      state.appCat = e.target.value;
      renderGeneratorControls();
      updateGeneratorOutput();
    });
    document.getElementById('ctrl-app-yield').addEventListener('input', e => {
      state.appYield = e.target.value;
      updateGeneratorOutput();
    });
    box.querySelectorAll('.thermo-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        state.appTough = pill.dataset.tough;
        renderGeneratorControls();
        updateGeneratorOutput();
      });
    });
    const condEl = document.getElementById('ctrl-app-cond');
    if (condEl) {
      condEl.addEventListener('change', e => { state.appCond = e.target.value; updateGeneratorOutput(); });
    }

    const ms = document.getElementById('extra-multiselect');
    if (ms) {
      const trigger = ms.querySelector('.m3-multiselect__trigger');
      trigger.addEventListener('click', e => {
        e.stopPropagation();
        const isOpen = ms.classList.toggle('m3-multiselect--open');
        trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
      ms.querySelectorAll('input[type="checkbox"]').forEach(cb => {
        cb.addEventListener('change', () => {
          const checked = Array.from(ms.querySelectorAll('input[type="checkbox"]:checked')).map(x => x.value);
          state.appExtras = checked;
          const valSpan = document.getElementById('extra-multiselect-text');
          valSpan.textContent = checked.length > 0
            ? checked.map(ex => EXTRA_SYMBOLS_MAP[ex] ? `${EXTRA_SYMBOLS_MAP[ex][lang]} (${ex})` : ex).join(', ')
            : t.extraPlaceholder;
          valSpan.classList.toggle('m3-multiselect__value--placeholder', checked.length === 0);
          updateGeneratorOutput();
        });
      });
    }
  } else if (state.genGroup === 'carbon') {
    const carbonConds = ['', '+N', '+AR', '+C', '+QT', '+A'];
    if (!carbonConds.includes(state.cCond)) state.cCond = '';
    const sufOpts = Object.entries(C_SUFFIX_MAP).map(([k, v]) =>
      `<option value="${k}" ${state.cSuffix === k ? 'selected' : ''}>${k ? k + ' – ' : ''}${v[lang]}</option>`
    ).join('');
    box.innerHTML = `
      <div class="m3-field">
        <label class="m3-field__label" for="ctrl-c-pct">${t.lblCarbon}</label>
        <div class="m3-input-box">
          <input id="ctrl-c-pct" type="number" step="0.05" min="0.05" max="1.20" value="${state.cPct}" class="m3-input" />
        </div>
      </div>
      <div class="m3-field">
        <label class="m3-field__label" for="ctrl-c-suf">${t.lblCSuffix}</label>
        <div class="m3-input-box">
          <select id="ctrl-c-suf" class="m3-input">${sufOpts}</select>
        </div>
      </div>
      <div class="m3-field">
        <label class="m3-field__label" for="ctrl-c-cond">${t.lblCond}</label>
        <div class="m3-input-box">
          <select id="ctrl-c-cond" class="m3-input">${getFilteredCondOpts(carbonConds, state.cCond)}</select>
        </div>
      </div>
    `;
    document.getElementById('ctrl-c-pct').addEventListener('input', e => { state.cPct = e.target.value; updateGeneratorOutput(); });
    document.getElementById('ctrl-c-suf').addEventListener('change', e => { state.cSuffix = e.target.value; updateGeneratorOutput(); });
    document.getElementById('ctrl-c-cond').addEventListener('change', e => { state.cCond = e.target.value; updateGeneratorOutput(); });
  } else if (state.genGroup === 'lowalloy' || state.genGroup === 'highalloy') {
    const isHigh = state.genGroup === 'highalloy';
    const allowedConds = isHigh ? ['', '+AT', '+QT', '+A', '+C'] : ['', '+QT', '+N', '+A', '+SR', '+C'];
    const cVal = isHigh ? state.haC : state.laC;
    const el1 = isHigh ? state.haEl1 : state.laEl1;
    const pct1 = isHigh ? state.haPct1 : state.laPct1;
    const el2 = isHigh ? state.haEl2 : state.laEl2;
    const pct2 = isHigh ? state.haPct2 : state.laPct2;
    let condVal = isHigh ? state.haCond : state.laCond;
    if (!allowedConds.includes(condVal)) {
      condVal = '';
      if (isHigh) state.haCond = ''; else state.laCond = '';
    }

    const elList = ['Cr', 'Ni', 'Mo', 'Mn', 'Si', 'V', 'W', 'Ti', 'Cu', 'Al'];
    const el1Opts = elList.map(el => `<option value="${el}" ${el1 === el ? 'selected' : ''}>${ELEMENT_NAMES[el][lang]} (${el})</option>`).join('');
    const el2Opts = [`<option value="NONE" ${el2 === 'NONE' ? 'selected' : ''}>—</option>`, ...elList.map(el => `<option value="${el}" ${el2 === el ? 'selected' : ''}>${ELEMENT_NAMES[el][lang]} (${el})</option>`)].join('');

    box.innerHTML = `
      <div class="m3-field">
        <label class="m3-field__label" for="ctrl-al-c">${t.lblCarbon}</label>
        <div class="m3-input-box">
          <input id="ctrl-al-c" type="number" step="0.01" min="0.01" max="2.00" value="${cVal}" class="m3-input" />
        </div>
      </div>
      <div class="m3-field">
        <label class="m3-field__label" for="ctrl-al-el1">${t.lblEl1}</label>
        <div class="m3-input-box">
          <select id="ctrl-al-el1" class="m3-input">${el1Opts}</select>
        </div>
      </div>
      <div class="m3-field">
        <label class="m3-field__label" for="ctrl-al-pct1">${t.lblPct1}</label>
        <div class="m3-input-box">
          <input id="ctrl-al-pct1" type="number" step="0.1" min="0.1" max="35" value="${pct1}" class="m3-input" />
        </div>
      </div>
      <div class="m3-field">
        <label class="m3-field__label" for="ctrl-al-el2">${t.lblEl2}</label>
        <div class="m3-input-box">
          <select id="ctrl-al-el2" class="m3-input">${el2Opts}</select>
        </div>
      </div>
      <div class="m3-field">
        <label class="m3-field__label" for="ctrl-al-pct2">${t.lblPct2}</label>
        <div class="m3-input-box">
          <input id="ctrl-al-pct2" type="number" step="0.1" min="0" max="35" value="${pct2}" class="m3-input" />
        </div>
      </div>
      <div class="m3-field">
        <label class="m3-field__label" for="ctrl-al-cond">${t.lblCond}</label>
        <div class="m3-input-box">
          <select id="ctrl-al-cond" class="m3-input">${getFilteredCondOpts(allowedConds, condVal)}</select>
        </div>
      </div>
    `;

    document.getElementById('ctrl-al-c').addEventListener('input', e => { if (isHigh) state.haC = e.target.value; else state.laC = e.target.value; updateGeneratorOutput(); });
    document.getElementById('ctrl-al-el1').addEventListener('change', e => { if (isHigh) state.haEl1 = e.target.value; else state.laEl1 = e.target.value; updateGeneratorOutput(); });
    document.getElementById('ctrl-al-pct1').addEventListener('input', e => { if (isHigh) state.haPct1 = e.target.value; else state.laPct1 = e.target.value; updateGeneratorOutput(); });
    document.getElementById('ctrl-al-el2').addEventListener('change', e => { if (isHigh) state.haEl2 = e.target.value; else state.laEl2 = e.target.value; updateGeneratorOutput(); });
    document.getElementById('ctrl-al-pct2').addEventListener('input', e => { if (isHigh) state.haPct2 = e.target.value; else state.laPct2 = e.target.value; updateGeneratorOutput(); });
    document.getElementById('ctrl-al-cond').addEventListener('change', e => { if (isHigh) state.haCond = e.target.value; else state.laCond = e.target.value; updateGeneratorOutput(); });
  }
}

function updateGeneratorOutput() {
  const generated = buildGeneratedCode();
  document.getElementById('gen-code-display').textContent = generated;
}

function updateDecoderOutput() {
  const parsed = parseENCode(state.code);
  const isError = Boolean(state.code && state.code.trim() && !parsed);
  const box = document.getElementById('code-input-box');
  box.classList.toggle('m3-input-box--error', isError);
  renderPresetsOrSuggestions(isError);
  renderResultCard(parsed, document.getElementById('decoder-result'));
}

function switchMode(newMode) {
  state.mode = newMode;
  document.querySelectorAll('.m3-tab').forEach(t => {
    const active = t.dataset.mode === state.mode;
    t.classList.toggle('m3-tab--active', active);
    t.setAttribute('aria-selected', active ? 'true' : 'false');
  });
  document.getElementById('view-decoder').classList.toggle('hidden', state.mode !== 'decoder');
  document.getElementById('view-generator').classList.toggle('hidden', state.mode !== 'generator');
}

function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
  const iconEl = document.getElementById('theme-icon');
  iconEl.textContent = state.theme === 'dark' ? 'light_mode' : 'dark_mode';
}

function applyLanguage() {
  const t = I18N[state.lang];
  document.documentElement.lang = state.lang;
  document.getElementById('app-title').textContent = t.title;
  document.getElementById('app-subtitle').innerHTML = t.subtitleHtml;
  document.getElementById('lang-label').textContent = t.langSwitch;
  document.getElementById('theme-toggle').title = t.themeTitle;
  document.getElementById('tab-decoder-text').textContent = t.tabDecoder;
  document.getElementById('tab-generator-text').textContent = t.tabGenerator;
  document.getElementById('code-input-label').textContent = t.inputLabel;
  document.getElementById('code-input').placeholder = t.inputPlaceholder;
  document.getElementById('trait-filter-header').textContent = t.traitFilterHeader;
  document.getElementById('gen-group-label').textContent = t.groupLabel;
  document.getElementById('gen-output-caption').textContent = t.outputCaption;
  document.getElementById('copy-btn-text').textContent = t.copy;
  document.getElementById('footer-text').textContent = t.footer;
  document.getElementById('footer-github-link').textContent = t.githubLink;
  document.getElementById('footer-disclaimer').textContent = t.disclaimer;
  document.getElementById('snackbar').textContent = t.copied;

  const groupSelect = document.getElementById('gen-group');
  Array.from(groupSelect.options).forEach(opt => {
    opt.textContent = t.groups[opt.value];
  });

  renderTraitFilters();
  renderGeneratorControls();
  updateDecoderOutput();
  updateGeneratorOutput();
}

function showSnackbar() {
  const sb = document.getElementById('snackbar');
  sb.classList.add('m3-snackbar--visible');
  setTimeout(() => sb.classList.remove('m3-snackbar--visible'), 2200);
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
  const codeInput = document.getElementById('code-input');

  codeInput.addEventListener('input', e => {
    state.code = e.target.value;
    updateDecoderOutput();
  });

  document.getElementById('clear-input').addEventListener('click', () => {
    state.code = '';
    codeInput.value = '';
    codeInput.focus();
    updateDecoderOutput();
  });

  document.addEventListener('click', e => {
    const ms = document.getElementById('extra-multiselect');
    if (ms && !ms.contains(e.target)) {
      ms.classList.remove('m3-multiselect--open');
      const trig = ms.querySelector('.m3-multiselect__trigger');
      if (trig) trig.setAttribute('aria-expanded', 'false');
    }
  });

  document.querySelectorAll('.m3-tab').forEach(tab => {
    tab.addEventListener('click', () => switchMode(tab.dataset.mode));
  });

  document.getElementById('gen-group').addEventListener('change', e => {
    state.genGroup = e.target.value;
    renderGeneratorControls();
    updateGeneratorOutput();
  });

  document.getElementById('theme-toggle').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme();
  });

  document.getElementById('lang-toggle').addEventListener('click', () => {
    state.lang = state.lang === 'cs' ? 'en' : 'cs';
    applyLanguage();
  });

  document.getElementById('copy-code-btn').addEventListener('click', async () => {
    const text = document.getElementById('gen-code-display').textContent;
    try {
      await navigator.clipboard.writeText(text);
    } catch (_) {
      const tmp = document.createElement('textarea');
      tmp.value = text;
      document.body.appendChild(tmp);
      tmp.select();
      document.execCommand('copy');
      document.body.removeChild(tmp);
    }
    showSnackbar();
  });

  applyTheme();
  applyLanguage();
});

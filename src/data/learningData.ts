import { LearningQuestion } from '../types';

export const LEARNING_QUIZ_QUESTIONS: LearningQuestion[] = [
  // International News
  {
    id: 'lq-news-1',
    category: 'International News',
    question: 'Roughly what share of global seaborne trade volume has historically transited the Suez Canal corridor?',
    options: ['Around 2%', 'Around 12%', 'Around 45%', 'Over 70%'],
    correctIndex: 1,
    explanation: 'Historically, roughly 12% of global seaborne trade passes through the Suez Canal and Bab el-Mandeb corridor connecting Asia and Europe.',
  },
  {
    id: 'lq-news-2',
    category: 'International News',
    question: 'Which international mechanism aims to reduce intra-African reliance on third-party foreign currencies for cross-border payments?',
    options: ['PAPSS (Pan-African Payment and Settlement System)', 'EU CBAM', 'NAFTA Chapter 11', 'Schengen Visa System'],
    correctIndex: 0,
    explanation: 'The African Continental Free Trade Area (AfCFTA) supports PAPSS to settle intra-African commercial transactions directly in local currencies.',
  },
  {
    id: 'lq-news-3',
    category: 'International News',
    question: 'Which European Union climate trade policy applies carbon pricing parity to imported heavy industrial goods like steel and cement?',
    options: ['Marshall Plan', 'Carbon Border Adjustment Mechanism (CBAM)', 'Bretton Woods Par Value', 'Maastricht Convergence'],
    correctIndex: 1,
    explanation: 'CBAM aligns the embedded carbon cost of selected imported industrial goods with the EU Emissions Trading System.',
  },
  {
    id: 'lq-news-4',
    category: 'International News',
    question: 'What term describes European leaders’ policy approach of reducing strategic over-dependence on China without severing broad trade?',
    options: ['Autarky', 'De-risking', 'Mercantilism', 'Dollarization'],
    correctIndex: 1,
    explanation: 'European officials coined "de-risking, not decoupling" to target critical dependencies like semiconductors and minerals.',
  },

  // World Geography
  {
    id: 'lq-geo-1',
    category: 'World Geography',
    question: 'Which maritime strait separates the Arabian Peninsula from Iran and carries roughly 20% of global petroleum liquids?',
    options: ['Strait of Malacca', 'Strait of Hormuz', 'Bosphorus Strait', 'Strait of Gibraltar'],
    correctIndex: 1,
    explanation: 'The Strait of Hormuz connects the Persian Gulf to the Gulf of Oman and Arabian Sea.',
  },
  {
    id: 'lq-geo-2',
    category: 'World Geography',
    question: 'Which two waterways are directly linked by the Turkish Straits (Bosphorus and Dardanelles)?',
    options: ['Red Sea and Indian Ocean', 'Black Sea and Mediterranean Sea', 'Baltic Sea and North Sea', 'Caspian Sea and Persian Gulf'],
    correctIndex: 1,
    explanation: 'Istanbul straddles the Bosphorus, linking the Black Sea via the Sea of Marmara and Dardanelles to the Aegean/Mediterranean.',
  },
  {
    id: 'lq-geo-3',
    category: 'World Geography',
    question: 'Which river basin is shared under the landmark 1960 water treaty brokered with World Bank participation?',
    options: ['Mekong River', 'Indus River Basin', 'Danube River', 'Amazon River'],
    correctIndex: 1,
    explanation: 'The 1960 Indus Waters Treaty allocated three eastern and three western rivers between India and Pakistan.',
  },
  {
    id: 'lq-geo-4',
    category: 'World Geography',
    question: 'Which island nation is the world’s largest archipelagic state spanning over 17,000 islands between the Indian and Pacific Oceans?',
    options: ['Philippines', 'Japan', 'Indonesia', 'New Zealand'],
    correctIndex: 2,
    explanation: 'Indonesia straddles critical maritime corridors including the Sunda and Lombok straits.',
  },

  // History
  {
    id: 'lq-hist-1',
    category: 'History',
    question: 'Which 1648 European treaty framework is widely cited as the foundational benchmark for modern territorial state sovereignty?',
    options: ['Treaty of Versailles', 'Peace of Westphalia', 'Treaty of Tordesillas', 'Congress of Vienna'],
    correctIndex: 1,
    explanation: 'The 1648 Peace of Westphalia ended the Thirty Years’ War and reinforced sovereign territorial jurisdiction.',
  },
  {
    id: 'lq-hist-2',
    category: 'History',
    question: 'Which scholar at Abbasid Baghdad authored the foundational treatise on algebra whose name gave rise to the word "algorithm"?',
    options: ['Ibn Sina', 'Al-Khwarizmi', 'Al-Biruni', 'Ibn Battuta'],
    correctIndex: 1,
    explanation: 'Muhammad ibn Musa al-Khwarizmi’s 9th-century work systematized algebraic problem solving.',
  },
  {
    id: 'lq-hist-3',
    category: 'History',
    question: 'Which 1955 gathering in Indonesia brought together 29 newly independent Asian and African nations?',
    options: ['Bretton Woods Conference', 'Bandung Conference', 'Yalta Conference', 'Helsinki Accords'],
    correctIndex: 1,
    explanation: 'The 1955 Bandung Conference laid ideological groundwork for the Non-Aligned Movement.',
  },
  {
    id: 'lq-hist-4',
    category: 'History',
    question: 'Which ancient Indus Valley city is famous for its Great Bath, baked-brick grid streets, and covered municipal drainage?',
    options: ['Persepolis', 'Mohenjo-daro', 'Uruk', 'Knossos'],
    correctIndex: 1,
    explanation: 'Mohenjo-daro in Sindh, Pakistan showcases advanced 2600–1900 BCE urban civic engineering.',
  },

  // Political Systems
  {
    id: 'lq-pol-1',
    category: 'Political Systems',
    question: 'How does a semi-presidential republic (like France) differ from a pure parliamentary republic?',
    options: [
      'It has no parliament or legislature.',
      'It pairs a directly elected President with a Prime Minister accountable to parliament.',
      'Judicial review is forbidden by law.',
      'Provinces cannot hold elections.',
    ],
    correctIndex: 1,
    explanation: 'In a semi-presidential system, executive authority is shared between an elected president and a cabinet responsible to the legislature.',
  },
  {
    id: 'lq-pol-2',
    category: 'Political Systems',
    question: 'What distinguishes a federal state (like Pakistan, Germany, Brazil, or the USA) from a unitary state?',
    options: [
      'A constitution divides sovereign powers between central and provincial/state governments.',
      'Only one political party can contest elections.',
      'The head of state must be hereditary.',
      'Local municipalities collect all national customs duties.',
    ],
    correctIndex: 0,
    explanation: 'Federalism constitutionally guarantees legislative and administrative authority to sub-national units.',
  },
  {
    id: 'lq-pol-3',
    category: 'Political Systems',
    question: 'In a constitutional monarchy such as the United Kingdom or Japan, where does day-to-day executive governing power reside?',
    options: [
      'With the hereditary monarch',
      'With the Prime Minister and Cabinet accountable to an elected parliament',
      'With an appointed council of admirals',
      'With regional governors',
    ],
    correctIndex: 1,
    explanation: 'The monarch acts as a ceremonial head of state bound by constitutional convention, while elected representatives govern.',
  },
  {
    id: 'lq-pol-4',
    category: 'Political Systems',
    question: 'Which 1961 international treaty codifies diplomatic immunities and embassy protections worldwide?',
    options: ['Geneva Naval Treaty', 'Vienna Convention on Diplomatic Relations', 'Ottawa Treaty', 'Kyoto Protocol'],
    correctIndex: 1,
    explanation: 'The 1961 Vienna Convention provides the legal foundation for permanent diplomatic missions.',
  },

  // International Organizations
  {
    id: 'lq-org-1',
    category: 'International Organizations',
    question: 'Which five countries hold permanent veto-wielding seats on the United Nations Security Council?',
    options: [
      'USA, UK, France, Germany, Japan',
      'USA, UK, France, Russia, China',
      'USA, China, India, Brazil, Russia',
      'UK, France, Italy, Canada, China',
    ],
    correctIndex: 1,
    explanation: 'The P5 reflects the major Allied victors of World War II upon the UN’s 1945 founding.',
  },
  {
    id: 'lq-org-2',
    category: 'International Organizations',
    question: 'Which pair of Nordic nations most recently ended historic non-alignment to join NATO in 2023–2024?',
    options: ['Norway and Denmark', 'Finland and Sweden', 'Austria and Switzerland', 'Ireland and Iceland'],
    correctIndex: 1,
    explanation: 'Finland joined in April 2023 and Sweden in March 2024, becoming NATO’s 31st and 32nd members.',
  },
  {
    id: 'lq-org-3',
    category: 'International Organizations',
    question: 'Which two institutions were created together at the 1944 Bretton Woods Conference?',
    options: [
      'WTO and NATO',
      'IMF and World Bank (IBRD)',
      'UNESCO and WHO',
      'OPEC and OECD',
    ],
    correctIndex: 1,
    explanation: 'Bretton Woods established the IMF for monetary/balance-of-payments stability and IBRD (World Bank) for reconstruction and development.',
  },
  {
    id: 'lq-org-4',
    category: 'International Organizations',
    question: 'What is the core collective-defense clause in NATO’s 1949 Washington Treaty?',
    options: ['Article 1', 'Article 5', 'Article 9', 'Article 50'],
    correctIndex: 1,
    explanation: 'Article 5 declares that an armed attack against one or more allies shall be considered an attack against them all.',
  },

  // Global Economics
  {
    id: 'lq-econ-1',
    category: 'Global Economics',
    question: 'Approximately what share of global allocated central-bank foreign exchange reserves is held in US dollars?',
    options: ['Around 15%', 'Around 32%', 'Around 58%', 'Over 92%'],
    correctIndex: 2,
    explanation: 'Per IMF COFER statistics, the US dollar accounts for roughly 58% of allocated global reserves.',
  },
  {
    id: 'lq-econ-2',
    category: 'Global Economics',
    question: 'What was the approximate decline in utility-scale solar photovoltaic electricity costs between 2010 and 2023?',
    options: ['About 10%', 'About 30%', 'Roughly 85–90%', 'Costs increased slightly'],
    correctIndex: 2,
    explanation: 'Learning curves and scale manufacturing in polysilicon, wafers, and cells drove nearly an 89% fall in solar LCOE.',
  },
  {
    id: 'lq-econ-3',
    category: 'Global Economics',
    question: 'Why do central banks raise benchmark policy interest rates during bouts of high demand-driven inflation?',
    options: [
      'To make borrowing costlier, moderate spending, and anchor inflation expectations',
      'To immediately build new ports',
      'To eliminate corporate income taxes',
      'To fix exchange rates to gold',
    ],
    correctIndex: 0,
    explanation: 'Higher interest rates raise credit costs for households and businesses, cooling aggregate demand.',
  },
  {
    id: 'lq-econ-4',
    category: 'Global Economics',
    question: 'Which country is the world’s single largest refiner/processor of critical minerals used in EV batteries (lithium, cobalt, rare earths)?',
    options: ['Switzerland', 'China', 'Canada', 'South Africa'],
    correctIndex: 1,
    explanation: 'While raw extraction spans Australia, Chile, Indonesia, and DRC, China dominates global mineral refining capacity.',
  },
];

export interface GuessCountryItem {
  id: string;
  countryName: string;
  region: string;
  clues: string[];
  fact: string;
}

export const GUESS_COUNTRY_CHALLENGES: GuessCountryItem[] = [
  {
    id: 'gc-turkey',
    countryName: 'Turkey',
    region: 'Europe & Middle East',
    clues: [
      'My largest city straddles two continents across a narrow strategic strait.',
      'I joined NATO in 1952 while also trading actively across the Black Sea and Middle East.',
      'Founded as a republic in 1923, my capital is Ankara rather than my largest metropolis.',
    ],
    fact: 'Turkey controls the Bosphorus and Dardanelles under the 1936 Montreux Convention.',
  },
  {
    id: 'gc-pakistan',
    countryName: 'Pakistan',
    region: 'South Asia',
    clues: [
      'My river valley hosted the Bronze Age cities of Mohenjo-daro and Harappa.',
      'With over 240 million residents, I bridge South Asia, Central Asia, and the Arabian Sea.',
      'My deep-water port at Gwadar connects to western China via the Karakoram corridor.',
    ],
    fact: 'Pakistan’s Karakoram region contains K2 and the longest non-polar glacial system outside the poles.',
  },
  {
    id: 'gc-indonesia',
    countryName: 'Indonesia',
    region: 'Southeast Asia',
    clues: [
      'I am the world’s largest archipelagic nation, comprising roughly 17,000 islands.',
      'I hosted the historic 1955 Bandung Conference of Asian and African nations.',
      'I hold the world’s largest nickel reserves crucial for electric-vehicle batteries.',
    ],
    fact: 'Indonesia is home to ~280 million people and anchors ASEAN.',
  },
  {
    id: 'gc-egypt',
    countryName: 'Egypt',
    region: 'North Africa / Middle East',
    clues: [
      'An artificial 19th-century canal on my territory carries ~12% of global seaborne commerce.',
      'With over 114 million people, I am the most populous country in the Arab world.',
      'My capital sits just south of the fertile Nile Delta.',
    ],
    fact: 'Egypt sits at the geographic hinge between Africa and Asia via the Sinai Peninsula.',
  },
  {
    id: 'gc-brazil',
    countryName: 'Brazil',
    region: 'Latin America',
    clues: [
      'Unlike my Spanish-speaking neighbors, my official language is Portuguese.',
      'Roughly 85%+ of my electricity comes from renewable hydropower and clean sources.',
      'I am a founding BRICS member housing ~60% of the Amazon basin.',
    ],
    fact: 'Brazil is one of the world’s top exporters of soybeans, iron ore, and regional commercial jets.',
  },
];

export interface TimelineRound {
  id: string;
  title: string;
  items: { id: string; label: string; year: number }[];
}

export const TIMELINE_CHALLENGES: TimelineRound[] = [
  {
    id: 'tl-modern-order',
    title: 'Foundations of the Modern World Order',
    items: [
      { id: 't1', label: 'Peace of Westphalia codifies state sovereignty', year: 1648 },
      { id: 't2', label: 'Bretton Woods establishes IMF & World Bank', year: 1944 },
      { id: 't3', label: 'Bandung Conference launches Non-Aligned solidarity', year: 1955 },
      { id: 't4', label: 'World Trade Organization (WTO) established', year: 1995 },
    ],
  },
  {
    id: 'tl-20th-century',
    title: '20th-Century Turning Points',
    items: [
      { id: 't5', label: 'Russian Revolution topples Tsarist autocracy', year: 1917 },
      { id: 't6', label: 'Wall Street Crash begins the Great Depression', year: 1929 },
      { id: 't7', label: 'Independence of Pakistan & India', year: 1947 },
      { id: 't8', label: 'Dissolution of the Soviet Union', year: 1991 },
    ],
  },
  {
    id: 'tl-ancient-to-medieval',
    title: 'Classical & Medieval Civilizations',
    items: [
      { id: 't9', label: 'Mature Indus Valley cities at Mohenjo-daro', year: -2500 },
      { id: 't10', label: 'Qin unification of China', year: -221 },
      { id: 't11', label: 'Founding of Abbasid Baghdad', year: 762 },
      { id: 't12', label: 'Gutenberg movable-type printing press', year: 1440 },
    ],
  },
];

export interface MapChallengeItem {
  id: string;
  prompt: string;
  regionHint: string;
  options: string[];
  correctOption: string;
  explanation: string;
}

export const MAP_CHALLENGES: MapChallengeItem[] = [
  {
    id: 'map-malacca',
    prompt: 'Which narrow waterway between Malaysia and Indonesia carries over a quarter of global traded oil and vast East Asian container traffic?',
    regionHint: 'Southeast Asia',
    options: ['Strait of Malacca', 'Strait of Dover', 'Bering Strait', 'Strait of Magellan'],
    correctOption: 'Strait of Malacca',
    explanation: 'The Strait of Malacca connects the Indian Ocean (Andaman Sea) directly to the South China Sea and Pacific.',
  },
  {
    id: 'map-bab-el-mandeb',
    prompt: 'Which chokepoint sits between Yemen on the Arabian Peninsula and Djibouti/Eritrea in the Horn of Africa?',
    regionHint: 'Red Sea Gateway',
    options: ['Strait of Hormuz', 'Bab el-Mandeb Strait', 'Dardanelles', 'Mozambique Channel'],
    correctOption: 'Bab el-Mandeb Strait',
    explanation: 'Bab el-Mandeb links the Red Sea (and Suez Canal) to the Gulf of Aden and Indian Ocean.',
  },
  {
    id: 'map-giuk',
    prompt: 'Which North Atlantic naval corridor lies between Greenland, Iceland, and the United Kingdom?',
    regionHint: 'North Atlantic',
    options: ['GIUK Gap', 'Suwalki Gap', 'Khyber Pass', 'Wakhan Corridor'],
    correctOption: 'GIUK Gap',
    explanation: 'The Greenland–Iceland–UK (GIUK) gap is historically vital for North Atlantic submarine monitoring and sea-lane defense.',
  },
  {
    id: 'map-suwalki',
    prompt: 'Which ~65 km border stretch connects Poland and Lithuania between Kaliningrad and Belarus?',
    regionHint: 'Eastern Europe',
    options: ['Fulda Gap', 'Suwałki Corridor', 'Siliguri Corridor', 'Golulan Heights'],
    correctOption: 'Suwałki Corridor',
    explanation: 'The Suwałki Corridor is the sole overland NATO link to Estonia, Latvia, and Lithuania.',
  },
];

export interface FactFictionItem {
  id: string;
  statement: string;
  isFact: boolean;
  explanation: string;
}

export const FACT_FICTION_ITEMS: FactFictionItem[] = [
  {
    id: 'ff-1',
    statement: 'The United Nations Security Council’s five permanent members all hold unilateral veto power over substantive resolutions.',
    isFact: true,
    explanation: 'Fact: Under Article 27 of the UN Charter, substantive Security Council resolutions require concurring votes of all P5 members.',
  },
  {
    id: 'ff-2',
    statement: 'The US dollar currently represents less than 15% of global central banks’ allocated foreign-exchange reserves.',
    isFact: false,
    explanation: 'Fiction: While its share has gradually edged down from ~71% in 2000, the USD still accounts for roughly ~58% of global allocated reserves.',
  },
  {
    id: 'ff-3',
    statement: 'The 1960 Indus Waters Treaty survived multiple wars between India and Pakistan while continuing technical river data exchanges.',
    isFact: true,
    explanation: 'Fact: The Permanent Indus Commission remained one of South Asia’s most durable bilateral frameworks for over six decades.',
  },
  {
    id: 'ff-4',
    statement: 'Utility-scale solar photovoltaic electricity became roughly 85–90% cheaper per megawatt-hour between 2010 and 2023.',
    isFact: true,
    explanation: 'Fact: IRENA cost benchmarks confirm rapid manufacturing learning curves drove solar LCOE below new coal in most markets.',
  },
  {
    id: 'ff-5',
    statement: 'All BRICS+ member countries share a unified mutual-defense military alliance treaty similar to NATO Article 5.',
    isFact: false,
    explanation: 'Fiction: BRICS+ is a diplomatic and economic dialogue forum with diverse, often non-aligned foreign policies—not a military alliance.',
  },
];

export interface DailyKnowledgeBriefItem {
  id: string;
  tag: string;
  title: string;
  takeaway: string;
}

export const DAILY_KNOWLEDGE_BRIEF: DailyKnowledgeBriefItem[] = [
  {
    id: 'dkb-1',
    tag: 'Chokepoints',
    title: 'Why Narrow Straits Dictate Global Inflation',
    takeaway: 'When vessels detour around Africa’s Cape of Good Hope instead of using Suez, voyages add 10–14 days, tightening global container capacity.',
  },
  {
    id: 'dkb-2',
    tag: 'History',
    title: 'The 1259 BCE Treaty of Kadesh',
    takeaway: 'Signed between Egypt and the Hittite Empire, it remains the world’s earliest surviving bilateral peace and extradition treaty.',
  },
  {
    id: 'dkb-3',
    tag: 'Economics',
    title: 'Distinguishing Liquidity from Insolvency',
    takeaway: 'A country with strong long-term growth can still face a temporary dollar liquidity crunch if short-term bond maturities cluster during high global interest rates.',
  },
  {
    id: 'dkb-4',
    tag: 'Diplomacy',
    title: 'Track-II Diplomacy Explained',
    takeaway: 'Informal dialogues among scholars, retired envoys, and policy experts test compromise ideas quietly when official talks are frozen.',
  },
  {
    id: 'dkb-5',
    tag: 'Tech Policy',
    title: 'Why Lithography Is a Single-City Bottleneck',
    takeaway: 'Extreme ultraviolet (EUV) machines required for sub-5nm AI chips integrate mirrors from Germany, light sources from California, and final assembly in the Netherlands.',
  },
];

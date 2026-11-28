import { EconomyTopic, ThinkTankEssay } from '../types';

export interface EconomyChartSeries {
  id: string;
  title: string;
  subtitle: string;
  unit: string;
  historicalLabel: string;
  currentLabel: string;
  points: { label: string; value: number; isEstimate?: boolean }[];
}

export const ECONOMY_CHART_SERIES: EconomyChartSeries[] = [
  {
    id: 'chart-global-trade',
    title: 'Global Merchandise & Services Trade Openness Index',
    subtitle: 'World exports as % of global GDP (World Bank historical vs. 2024–2025 est.)',
    unit: '% GDP',
    historicalLabel: '1980–2019 Historical',
    currentLabel: '2024–2025 Estimate',
    points: [
      { label: '1980', value: 19 },
      { label: '1995', value: 21 },
      { label: '2008', value: 31 },
      { label: '2015', value: 28 },
      { label: '2020', value: 26 },
      { label: '2023', value: 29 },
      { label: '2025*', value: 29.4, isEstimate: true },
    ],
  },
  {
    id: 'chart-public-debt',
    title: 'Global Public Debt-to-GDP Trajectory',
    subtitle: 'General government gross debt (% of global GDP, IMF Fiscal Monitor reference)',
    unit: '% GDP',
    historicalLabel: '2000–2020 Historical',
    currentLabel: '2024–2026 Projection',
    points: [
      { label: '2000', value: 64 },
      { label: '2008', value: 65 },
      { label: '2015', value: 80 },
      { label: '2020', value: 99 },
      { label: '2022', value: 92 },
      { label: '2024*', value: 93, isEstimate: true },
      { label: '2026*', value: 95, isEstimate: true },
    ],
  },
];

export const ECONOMY_TOPICS: EconomyTopic[] = [
  {
    id: 'econ-macro-basics',
    title: 'How the Global Economy Works',
    group: 'Macroeconomics',
    summary: 'Connecting household consumption, capital investment, cross-border trade balances, and productivity growth across interdependent economies.',
    historicalStat: 'World GDP expanded from ~$11 trillion (1980) to ~$87 trillion (2019), World Bank historical series.',
    currentEstimate: 'Global output sits near ~$110 trillion nominal (2024–2025 IMF reference estimate) with steady ~3.1–3.2% baseline growth.',
    analysis: [
      'Real long-term prosperity rises when workers produce more per hour through technology, infrastructure, and education—known as total factor productivity.',
      'Because one country’s imports are another’s exports, trade imbalances mirror national saving vs. investment habits rather than tariffs alone.',
    ],
    keyIndicators: [
      { label: 'Global Growth Baseline', value: '~3.2%', note: '2024–2025 IMF WEO Reference Estimate' },
      { label: 'Services Share of Output', value: '~65%', note: 'Historical OECD & World Bank Average' },
    ],
  },
  {
    id: 'econ-central-banks',
    title: 'Inflation & Central Bank Interest Rates',
    group: 'Macroeconomics',
    summary: 'How institutions like the Federal Reserve, ECB, Bank of England, and State Bank of Pakistan balance price stability against employment.',
    historicalStat: 'Advanced-economy policy rates averaged near 0–1% throughout 2009–2021.',
    currentEstimate: 'Following 2022–2023 tightening cycles, central banks operate in a higher neutral-rate regime (2024–2025).',
    analysis: [
      'Raising policy interest rates cools credit demand and anchors inflation expectations, though high borrowing costs strain indebted firms and governments.',
      'Supply shocks—like shipping disruptions or drought—cannot be solved by rate hikes alone without risking recession.',
    ],
    keyIndicators: [
      { label: 'Standard Inflation Target', value: '2.0%', note: 'Fed / ECB / BoE Reference Mandate' },
      { label: 'Transmission Lag', value: '12–18 mo', note: 'Historical Monetary Policy Lag' },
    ],
  },
  {
    id: 'econ-imf-wb',
    title: 'IMF & World Bank Explained',
    group: 'Global Institutions',
    summary: 'Created at the 1944 Bretton Woods Conference, the IMF stabilizes short-term balance-of-payments crises while the World Bank funds long-term development.',
    historicalStat: '44 allied nations founded both Bretton Woods institutions in July 1944.',
    currentEstimate: 'Nearly 190 member countries; active debates focus on expanding climate lending and Emerging Market quota voice.',
    analysis: [
      'Countries turn to the IMF when foreign-exchange reserves run dangerously low; loans carry structural reforms (fiscal discipline, subsidy targeting) that often spark domestic debate.',
      'The World Bank’s IDA arm provides concessional grants and low-interest loans to the world’s lowest-income states.',
    ],
    keyIndicators: [
      { label: 'Founding Year', value: '1944', note: 'Bretton Woods Historical Record' },
      { label: 'Member Nations', value: '190+', note: 'Current Institutional Membership' },
    ],
  },
  {
    id: 'econ-wto-trade',
    title: 'World Trade Organization & Trade Agreements',
    group: 'Global Institutions',
    summary: 'How multilateral Most-Favored-Nation rules, regional mega-deals (RCEP, USMCA, AfCFTA), and dispute panels govern global commerce.',
    historicalStat: 'Average applied global tariffs fell sharply between GATT 1947 and WTO 2005.',
    currentEstimate: 'WTO Appellate Body remains stalled while bilateral tariffs and green subsidies expand.',
    analysis: [
      'When multilateral dispute settlement weakens, smaller trading economies lose legal protection against unilateral trade coercion.',
    ],
    keyIndicators: [
      { label: 'WTO Launch', value: '1995', note: 'Replaced 1947 GATT Framework' },
      { label: 'Regional Deals Active', value: '360+', note: 'WTO RTA Database Count' },
    ],
  },
  {
    id: 'econ-currencies',
    title: 'Global Currencies & US Dollar Dominance',
    group: 'Macroeconomics',
    summary: 'Why the US dollar still anchors ~58% of allocated central-bank reserves and ~88% of foreign-exchange transactions despite rising multipolarity.',
    historicalStat: 'USD share of global allocated FX reserves was ~71% in 2000.',
    currentEstimate: 'Gradual diversification places USD near ~58% alongside Euro (~20%), Yen, Pound, and Renminbi (~2–3%).',
    analysis: [
      'A global reserve currency requires deep, liquid, open capital markets and predictable rule of law—making sudden replacement difficult.',
    ],
    keyIndicators: [
      { label: 'USD Reserve Share', value: '~58%', note: 'IMF COFER Reference Data' },
      { label: 'Euro Reserve Share', value: '~20%', note: 'IMF COFER Reference Data' },
    ],
  },
  {
    id: 'econ-brics-dev',
    title: 'BRICS & Alternative Development Banks',
    group: 'Global Institutions',
    summary: 'How the New Development Bank (NDB) and Asian Infrastructure Investment Bank (AIIB) complement—and compete with—Western multilateral lenders.',
    historicalStat: 'NDB and AIIB launched in 2014–2016 with $100B+ initial authorized capital.',
    currentEstimate: 'Increasing focus on local-currency project bonds for transport, water, and clean grids.',
    analysis: [
      'Alternative development banks expand infrastructure financing options across Asia, Africa, and Latin America without replacing IMF crisis-lending capacity.',
    ],
    keyIndicators: [
      { label: 'NDB HQ', value: 'Shanghai', note: 'Established 2014' },
      { label: 'AIIB Members', value: '100+', note: 'Approved Global Members' },
    ],
  },
  {
    id: 'econ-supply-chains',
    title: 'Global Supply Chains & Chokepoints',
    group: 'Trade & Energy',
    summary: 'From microchips to fertilizer, why modern manufacturing spans dozens of borders and depends on narrow straits like Malacca, Suez, and Panama.',
    historicalStat: 'Over 80% of world merchandise volume moves by sea (UNCTAD historical baseline).',
    currentEstimate: 'Firms are adding "China+1" assembly sites in India, Vietnam, Mexico, and Morocco.',
    analysis: [
      'Complete reshoring is prohibitively expensive; instead, corporations build dual-sourcing resilience for critical components.',
    ],
    keyIndicators: [
      { label: 'Seaborne Trade Share', value: '>80%', note: 'By Volume (UNCTAD)' },
      { label: 'Suez Historic Share', value: '~12%', note: 'Global Seaborne Commerce' },
    ],
  },
  {
    id: 'econ-oil-gas',
    title: 'Oil, Natural Gas & Energy Markets',
    group: 'Trade & Energy',
    summary: 'Understanding OPEC+ spare capacity, seaborne LNG flexibility, and why energy shocks ripple directly into food and transport prices.',
    historicalStat: 'The 1973 and 1979 oil shocks triggered global stagflation and strategic petroleum reserves.',
    currentEstimate: 'US LNG exports and OPEC+ production management jointly shape seasonal gas and crude benchmarks.',
    analysis: [
      'Even as solar and EVs scale rapidly, oil remains indispensable for aviation, shipping, petrochemicals, and heavy trucking.',
    ],
    keyIndicators: [
      { label: 'World Oil Demand', value: '~103M bpd', note: '2024 IEA Reference Estimate' },
      { label: 'Hormuz Transit', value: '~20%', note: 'Global Petroleum Liquids' },
    ],
  },
  {
    id: 'econ-green-economy',
    title: 'Climate Economics & Green Transition',
    group: 'Trade & Energy',
    summary: 'Carbon pricing, green industrial subsidies, climate-adaptation financing, and the plummeting cost curves of solar and battery storage.',
    historicalStat: 'Utility solar electricity costs fell roughly 85–90% between 2010 and 2023 (IRENA).',
    currentEstimate: 'Global clean-energy investment surpasses fossil-fuel upstream capital spending.',
    analysis: [
      'High interest rates raise upfront capital costs for wind and solar in developing nations—making concessional green finance crucial.',
    ],
    keyIndicators: [
      { label: 'Solar Cost Drop', value: '~89%', note: '2010–2023 Historical Trend' },
      { label: 'EU Carbon Price', value: 'CBAM Era', note: 'Border Adjustment Active' },
    ],
  },
  {
    id: 'econ-debt-developing',
    title: 'Sovereign Debt in Developing Nations',
    group: 'Macroeconomics',
    summary: 'Why dozens of low- and middle-income nations spend more on interest payments than healthcare or schools—and why debt restructuring is complex.',
    historicalStat: 'Paris Club coordinated sovereign restructurings cleanly during the 1990s–2000s.',
    currentEstimate: 'A fragmented creditor mix (Eurobond holders, China, multilaterals) slows G20 Common Framework resolutions.',
    analysis: [
      'Distinguishing temporary liquidity crunches from long-term insolvency requires faster transparency among bilateral and private bondholders.',
    ],
    keyIndicators: [
      { label: 'Debt Service Burden', value: 'Multi-decade high', note: 'World Bank IDS Reference' },
      { label: 'Creditor Types', value: '3 Blocs', note: 'Paris Club, Private Bonds, Non-Paris Bilateral' },
    ],
  },
  {
    id: 'econ-semiconductors',
    title: 'Semiconductors & Strategic Technology Trade',
    group: 'Trade & Energy',
    summary: 'The economics of the world’s most intricate supply chain—where nanometers of precision carry geopolitical weight.',
    historicalStat: 'East Asia scaled from ~10% of global chip fabrication in 1990 to >70% by 2020.',
    currentEstimate: 'Massive public subsidies in US, EU, and Japan seek 20–30% domestic advanced-fab resilience.',
    analysis: [
      'Extreme capital intensity ($15–20B per modern fab) means no single country achieves full autarky across tools, wafers, and design software.',
    ],
    keyIndicators: [
      { label: 'Modern Fab Cost', value: '$15B–$20B', note: 'Industry Capital Benchmark' },
      { label: 'EUV Lithography', value: 'Single-Source', note: 'Netherlands / Global Supply Chain' },
    ],
  },
  {
    id: 'econ-inequality',
    title: 'Global Wealth Distribution & Inequality',
    group: 'Macroeconomics',
    summary: 'Why inequality between nations has narrowed due to Asian growth while wealth inequality inside major nations has widened.',
    historicalStat: 'Global extreme poverty fell from ~38% (1990) to under 10% (2019), World Bank historical data.',
    currentEstimate: 'Pandemic shocks, inflation, and uneven AI productivity gains test social mobility across generations.',
    analysis: [
      'Investing in public education, progressive taxation, and digital access remains central to sustaining broad-based growth.',
    ],
    keyIndicators: [
      { label: 'Extreme Poverty Drop', value: '38% → <10%', note: '1990–2019 World Bank Trend' },
      { label: 'Key Driver', value: 'Human Capital', note: 'Education & Health Access' },
    ],
  },
  {
    id: 'econ-digital-finance',
    title: 'Digital Currencies, Fintech & Cross-Border Payments',
    group: 'Macroeconomics',
    summary: 'From mobile money in Kenya and UPI in India to central bank digital currencies (CBDCs) lowering global remittance fees.',
    historicalStat: 'Traditional cross-border remittances long averaged 6–7% in transaction fees.',
    currentEstimate: 'Instant domestic payment rails and bilateral settlement bridges rapidly expand financial inclusion.',
    analysis: [
      'Instant low-cost payment networks unlock credit access for small merchants without requiring speculative cryptocurrencies.',
    ],
    keyIndicators: [
      { label: 'UN SDG Fee Target', value: '<3%', note: 'Global Remittance Cost Goal' },
      { label: 'CBDC Pilots', value: '130+ Nations', note: 'Research / Pilot Stage' },
    ],
  },
  {
    id: 'econ-sanctions',
    title: 'Economic Sanctions & Financial Statecraft',
    group: 'Global Institutions',
    summary: 'How asset freezes, SWIFT restrictions, export controls, and secondary sanctions function as tools of coercive diplomacy.',
    historicalStat: 'Comprehensive UN trade sanctions were widely used in the 1990s before shifting to targeted "smart sanctions".',
    currentEstimate: 'Widespread unilateral sanctions prompt target states to build parallel shipping fleets and non-dollar clearing.',
    analysis: [
      'Sanctions degrade long-term industrial capacity effectively over years, yet rarely compel immediate political capitulation on vital security issues.',
    ],
    keyIndicators: [
      { label: 'Primary Lever', value: 'Correspondent Banking', note: 'USD & EUR Clearing Access' },
      { label: 'Secondary Effect', value: 'Trade Rerouting', note: 'Intermediary Hub Adaptation' },
    ],
  },
];

export const THINK_TANK_ESSAYS: ThinkTankEssay[] = [
  {
    id: 'tt-empire-to-multipolarity',
    title: 'From Empire to Multipolarity: How Global Power Shifts',
    theme: 'International Order',
    readTime: '11 min read',
    authorDesk: 'INSIGHT Strategic Studies Desk',
    publishedLabel: 'Essay No. 01 • Foundational Analysis',
    deck: 'Why international systems rarely transition smoothly—and what 19th-century Concert diplomacy and 20th-century institutions teach us about today’s asymmetric order.',
    pullQuote: 'Power today is neither unipolar nor neatly multipolar; it is layered across military reach, financial liquidity, and technological ecosystems.',
    sections: [
      {
        heading: '1. The Illusion of Linear Power Transitions',
        body: 'Commentators often treat global leadership like a relay baton passed cleanly from one hegemon to another. Historically, systemic shifts produce overlapping spheres of influence where incumbent powers retain structural advantages—such as deep financial markets and alliance trust—long after their share of global manufacturing declines.',
      },
      {
        heading: '2. The Agency of Middle Powers',
        body: 'States like India, Brazil, Turkey, Indonesia, and Saudi Arabia refuse cold-war binary camps. By practicing multi-alignment, they extract technology from the West, infrastructure and trade from China, and discounted commodities where available.',
      },
    ],
    diagramTitle: 'Drivers of Systemic Power Transition',
    diagramNodes: [
      { step: '01. Economic Base', detail: 'Demographic trends, industrial scale, and productivity innovation.' },
      { step: '02. Technological Edge', detail: 'Compute, semiconductors, energy storage, and communications.' },
      { step: '03. Institutional Legitimacy', detail: 'Alliances, reserve currencies, and multilateral rule-making.' },
      { step: '04. Crisis Stability', detail: 'Diplomatic guardrails preventing miscalculation during shifts.' },
    ],
    references: ['Paul Kennedy, Rise and Fall of the Great Powers', 'Foreign Affairs Systemic Order Archives'],
  },
  {
    id: 'tt-geography-destiny',
    title: 'Geography Is Still Destiny: Rivers, Straits & Mountain Passes',
    theme: 'Geopolitics & Space',
    readTime: '9 min read',
    authorDesk: 'INSIGHT Cartographic Desk',
    publishedLabel: 'Essay No. 02 • Geopolitics',
    deck: 'Digital cloud networks have not erased physical terrain: why straits, mountain watersheds, and warm-water ports continue dictating national strategy.',
    pullQuote: 'Even artificial intelligence runs on physical undersea cables landing at narrow coastal chokepoints.',
    sections: [
      {
        heading: '1. Chokepoints of Maritime Commerce',
        body: 'Roughly half of global seaborne energy and container freight passes through a handful of narrow waterways: Malacca, Hormuz, Bab el-Mandeb, Suez, the Turkish Straits, and Panama. Naval strategy revolves around keeping these arteries open—or denying them in crisis.',
      },
      {
        heading: '2. Hydro-Politics in a Warming World',
        body: 'In the Indus, Nile, Mekong, and Tigris–Euphrates basins, upstream dam construction and glacial melt variability turn river treaties into vital pillars of national survival.',
      },
    ],
    diagramTitle: 'Geographic Leverage Matrix',
    diagramNodes: [
      { step: 'Maritime Chokepoints', detail: 'Suez, Hormuz, Malacca govern freight insurance & energy flows.' },
      { step: 'Transboundary Rivers', detail: 'Indus, Nile, Mekong bind upstream and downstream stability.' },
      { step: 'Subsea Infrastructure', detail: '95%+ of intercontinental internet traffic travels via seabed fiber.' },
    ],
    references: ['Tim Marshall, Prisoners of Geography', 'UNCTAD Maritime Chokepoint Assessments'],
  },
  {
    id: 'tt-ai-cyber-geopolitics',
    title: 'Artificial Intelligence, Cyber Power & Information Sovereignty',
    theme: 'Technology & Security',
    readTime: '10 min read',
    authorDesk: 'INSIGHT Tech & Governance Desk',
    publishedLabel: 'Essay No. 03 • Frontier Policy',
    deck: 'Compute clusters, submarine cables, synthetic media, and automated cyber defense are becoming decisive instruments of statecraft.',
    pullQuote: 'Unlike nuclear weapons, frontier AI capabilities diffuse through civilian startups, open-weight research, and commercial cloud data centers.',
    sections: [
      {
        heading: '1. Compute as Strategic Infrastructure',
        body: 'Training frontier models demands vast electrical power, specialized cooling, and high-bandwidth memory chips—turning data-center siting into an energy and trade policy question.',
      },
      {
        heading: '2. Epistemic Security & Public Trust',
        body: 'Synthetic audio, video, and targeted micro-propaganda challenge democratic elections and crisis diplomacy alike, making media literacy and provenance standards civic necessities.',
      },
    ],
    diagramTitle: 'The Sovereign AI Stack',
    diagramNodes: [
      { step: 'Layer 1: Minerals & Energy', detail: 'Copper, silicon, and gigawatt baseload electricity.' },
      { step: 'Layer 2: Semiconductors', detail: 'EUV lithography and advanced packaging fabs.' },
      { step: 'Layer 3: Models & Data', detail: 'Multilingual training corpora and safety evaluation.' },
      { step: 'Layer 4: Civic Governance', detail: 'Verification standards and critical-infrastructure resilience.' },
    ],
    references: ['OECD AI Policy Observatory', 'UNESCO Ethics of AI Recommendation'],
  },
  {
    id: 'tt-global-south-rise',
    title: 'The Rise of the Global South: Agency Beyond Alignment',
    theme: 'Diplomacy & Development',
    readTime: '10 min read',
    authorDesk: 'INSIGHT Global South Desk',
    publishedLabel: 'Essay No. 04 • Multilateralism',
    deck: 'How demographic growth, resource leverage, and pragmatic diplomacy empower developing nations to set agendas on debt, trade, and climate.',
    pullQuote: 'The Global South is not a single ideological bloc—it is a shared demand for equal voice at global rule-making tables.',
    sections: [
      {
        heading: '1. Beyond Cold War Non-Alignment',
        body: 'Unlike the 1955 Bandung era, today’s major developing nations hold substantial manufacturing share, critical minerals, and sovereign wealth pools.',
      },
      {
        heading: '2. Reforming Multilateral Finance',
        body: 'Proposals like the Bridgetown Initiative seek climate-resilient debt clauses and expanded IMF Special Drawing Rights so vulnerable countries are not punished twice by disasters and high interest rates.',
      },
    ],
    diagramTitle: 'Pillars of Global South Leverage',
    diagramNodes: [
      { step: 'Demographics', detail: 'Africa and South Asia supply nearly all global workforce growth to 2050.' },
      { step: 'Critical Minerals', detail: 'Reserves of lithium, cobalt, copper, and nickel anchor clean tech.' },
      { step: 'Diplomatic Coalitions', detail: 'G20 African Union seat, BRICS+, and ASEAN centrality.' },
    ],
    references: ['UNCTAD Trade and Development Reports', 'Bridgetown Initiative Policy Briefs'],
  },
  {
    id: 'tt-future-of-warfare',
    title: 'The Future of Warfare: Drones, Space & Industrial Endurance',
    theme: 'Security Studies',
    readTime: '9 min read',
    authorDesk: 'INSIGHT Defense & Strategy Desk',
    publishedLabel: 'Essay No. 05 • Security',
    deck: 'How inexpensive autonomous drones, commercial satellite constellations, and artillery shell manufacturing have rewritten assumptions about modern conflict.',
    pullQuote: 'Twenty-first-century wars pair algorithmic targeting software with twentieth-century industrial production lines.',
    sections: [
      {
        heading: '1. Cost Asymmetry in the Air and Sea',
        body: 'Uncrewed aerial and naval drones costing thousands of dollars can threaten multi-million-dollar platforms—forcing militaries to invest in electronic warfare, lasers, and layered air defense.',
      },
      {
        heading: '2. Industrial Depth Returns',
        body: 'Recent conflicts demonstrated that precision stockpiles exhaust rapidly, elevating factory surge capacity and supply-chain security back to strategic primacy.',
      },
    ],
    diagramTitle: 'Shifts in Modern Military Doctrine',
    diagramNodes: [
      { step: 'Transparent Battlefield', detail: 'Commercial SAR satellites and thermal drones eliminate concealment.' },
      { step: 'Attritable Swarming', detail: 'High-volume low-cost autonomous systems complement exquisite jets.' },
      { step: 'Spectrum Dominance', detail: 'Electronic jamming and cyber resilience decide sensor survival.' },
    ],
    references: ['IISS Military Balance Essays', 'RUSI Modern Conflict Studies'],
  },
  {
    id: 'tt-democracy-authoritarianism',
    title: 'Democracy vs. Authoritarianism in the 21st Century',
    theme: 'Political Systems',
    readTime: '10 min read',
    authorDesk: 'INSIGHT Comparative Politics Desk',
    publishedLabel: 'Essay No. 06 • Political Theory',
    deck: 'Examining why institutional trust, judicial independence, economic delivery, and algorithmic social media determine regime resilience.',
    pullQuote: 'Democracies rarely fall only to external armies; they erode when institutions stop delivering tangible fairness for ordinary citizens.',
    sections: [
      {
        heading: '1. The Performance Test',
        body: 'Citizens evaluate governance through housing affordability, clean water, rule of law, and dignity. When polarization paralyzes legislatures, populist shortcuts gain appeal.',
      },
      {
        heading: '2. Information Ecosystems & Accountability',
        body: 'Independent journalism, local civic participation, and transparent electoral bodies remain the indispensable immune system of constitutional self-government.',
      },
    ],
    diagramTitle: 'Pillars of Institutional Resilience',
    diagramNodes: [
      { step: 'Independent Judiciary', detail: 'Enforces constitutional limits equally on rulers and citizens.' },
      { step: 'Plural Media & Civil Society', detail: 'Exposes corruption and channels peaceful dissent.' },
      { step: 'State Capacity', detail: 'Delivers infrastructure, education, and economic opportunity.' },
    ],
    references: ['V-Dem Annual Democracy Report', 'Freedom House Comparative Studies'],
  },
  {
    id: 'tt-climate-conflict',
    title: 'Climate Change, Water Stress & Future Conflict Risk',
    theme: 'Environment & Security',
    readTime: '9 min read',
    authorDesk: 'INSIGHT Climate & Resource Desk',
    publishedLabel: 'Essay No. 07 • Human Security',
    deck: 'Climate change rarely causes war in isolation—instead, it acts as a threat multiplier magnifying rural displacement, food inflation, and weak governance.',
    pullQuote: 'Adaptation infrastructure—early flood warning, drought-tolerant crops, and river treaties—is conflict prevention.',
    sections: [
      {
        heading: '1. Threat Multiplication in Fragile Regions',
        body: 'Across the Sahel, Horn of Africa, and Indus–Ganges deltas, extreme heat and erratic rainfall strain pastoralist–farmer coexistence and urban infrastructure.',
      },
      {
        heading: '2. Cooperative Resource Diplomacy',
        body: 'Shared scientific hydrology data and joint basin investment turn potential water zero-sum disputes into shared resilience.',
      },
    ],
    diagramTitle: 'Climate-to-Security Transmission Chain',
    diagramNodes: [
      { step: 'Physical Shock', detail: 'Multi-year drought, heatwaves, or catastrophic river flooding.' },
      { step: 'Livelihood Loss', detail: 'Crop failure, livestock loss, and urban food-price spikes.' },
      { step: 'Governance Mediator', detail: 'Social safety nets prevent instability; weak institutions fracture.' },
    ],
    references: ['IPCC Sixth Assessment Report (AR6)', 'UNEP Environmental Peacebuilding'],
  },
  {
    id: 'tt-borders-drawn',
    title: 'Why Modern Borders Look the Way They Do',
    theme: 'Historical Geography',
    readTime: '9 min read',
    authorDesk: 'INSIGHT History Desk',
    publishedLabel: 'Essay No. 08 • Cartography',
    deck: 'How colonial rulers, treaty compromises, mountain watersheds, and post-imperial partitions etched lines onto maps that still govern human identity.',
    pullQuote: 'Straight lines on a map almost always reveal an external cartographer working far from the rivers and communities below.',
    sections: [
      {
        heading: '1. From Fluid Frontiers to Hard Borders',
        body: 'Pre-modern empires operated with permeable frontier marches rather than passport-checked lines. Modern territorial sovereignty required mapping every square kilometer.',
      },
      {
        heading: '2. Partition Legacies',
        body: 'The Radcliffe Line in South Asia (1947), Sykes–Picot mandates in the Levant, and the 1884 Berlin lines in Africa split integrated trade basins and communities—creating enduring diplomatic challenges.',
      },
    ],
    diagramTitle: 'How Borders Form Historically',
    diagramNodes: [
      { step: 'Natural Barriers', detail: 'Mountain ridges (Pyrenees, Karakoram) and navigable rivers.' },
      { step: 'Treaty Arbitration', detail: 'Negotiated settlements (e.g., 1648 Westphalia, post-WWI commissions).' },
      { step: 'Post-Colonial Continuity', detail: 'Uti possidetis juris preserved colonial lines to deter endless border wars.' },
    ],
    references: ['UN Cartographic Section Archives', 'Journal of Historical Geography'],
  },
  {
    id: 'tt-energy-transition',
    title: 'The Geopolitics of the Clean Energy Transition',
    theme: 'Energy & Macro',
    readTime: '10 min read',
    authorDesk: 'INSIGHT Energy Desk',
    publishedLabel: 'Essay No. 09 • Geo-Economics',
    deck: 'Electrifying transport and grids replaces recurring fuel imports with upfront manufacturing supply chains—creating new winners and strategic dependencies.',
    pullQuote: 'Oil is consumed daily; solar panels and grid batteries operate for decades once installed—fundamentally altering import leverage.',
    sections: [
      {
        heading: '1. Petrostates Under Structural Transition',
        body: 'Hydrocarbon producers with low extraction costs and sovereign wealth funds (like Gulf states) are racing to monetize reserves early while investing in solar and data centers.',
      },
      {
        heading: '2. Manufacturing vs. Extraction',
        body: 'While lithium and copper deposits are scattered globally, refining and battery-cell manufacturing remain heavily concentrated—spurring industrial policy worldwide.',
      },
    ],
    diagramTitle: 'Fossil vs. Electrified Geopolitics',
    diagramNodes: [
      { step: 'Fossil Model', detail: 'Daily tanker/pipeline flows; chokepoint vulnerability; cartel quotas.' },
      { step: 'Clean-Tech Model', detail: 'Upfront mineral refining; grid interconnections; software load balancing.' },
    ],
    references: ['IEA Net Zero & Energy Security Briefs', 'IRENA Geopolitics of Energy Transformation'],
  },
  {
    id: 'tt-information-power',
    title: 'Media, Narratives & Soft Power in International Relations',
    theme: 'Culture & Diplomacy',
    readTime: '8 min read',
    authorDesk: 'INSIGHT Public Diplomacy Desk',
    publishedLabel: 'Essay No. 10 • Soft Power',
    deck: 'Why universities, cinema, scientific credibility, journalism, and cultural exchange shape international influence alongside fleets and tariffs.',
    pullQuote: 'Soft power works through attraction and credibility—both of which vanish the moment audiences sense crude propaganda.',
    sections: [
      {
        heading: '1. Beyond Hard Coercion',
        body: 'Coined by Joseph Nye, soft power rests on culture, political values, and foreign policy legitimacy. International students, sports, and cuisine build enduring human bridges.',
      },
      {
        heading: '2. Critical Literacy in an Era of Feeds',
        body: 'Readers equipped to verify primary documents, cross-check independent outlets, and distinguish commentary from verified reporting remain resilient against manipulation.',
      },
    ],
    diagramTitle: 'Spectrum of National Influence',
    diagramNodes: [
      { step: 'Hard Power', detail: 'Military deterrence and economic sanctions/aid.' },
      { step: 'Soft Power', detail: 'Universities, culture, scientific leadership, and credible norms.' },
      { step: 'Smart Power', detail: 'Coordinating credible diplomacy backed by institutional capability.' },
    ],
    references: ['Joseph Nye, Soft Power', 'Reuters Institute Digital News Report'],
  },
];

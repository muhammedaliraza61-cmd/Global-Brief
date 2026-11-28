import { GeopoliticsExplainer } from '../types';

export interface DiplomaticArc {
  id: string;
  fromLat: number;
  fromLng: number;
  toLat: number;
  toLng: number;
  label: string;
  tone: 'emerald' | 'gold';
}

export const DIPLOMATIC_ARCS: DiplomaticArc[] = [
  { id: 'arc-us-china', fromLat: 38.9, fromLng: -77.0, toLat: 39.9, toLng: 116.4, label: 'Washington – Beijing Strategic Competition', tone: 'gold' },
  { id: 'arc-cpec', fromLat: 39.9, fromLng: 116.4, toLat: 33.7, toLng: 73.0, label: 'China – Pakistan Economic Corridor', tone: 'emerald' },
  { id: 'arc-eu-us', fromLat: 50.8, fromLng: 4.3, toLat: 38.9, toLng: -77.0, label: 'Transatlantic NATO & Trade Axis', tone: 'emerald' },
  { id: 'arc-gulf-indo', fromLat: 24.5, fromLng: 54.4, toLat: 28.6, toLng: 77.2, label: 'Gulf – South Asia Energy & Trade Corridor', tone: 'gold' },
  { id: 'arc-brics', fromLat: -15.8, fromLng: -47.9, toLat: -25.7, toLng: 28.2, label: 'Global South BRICS+ Dialogue', tone: 'emerald' },
];

export const GEOPOLITICS_EXPLAINERS: GeopoliticsExplainer[] = [
  {
    id: 'geo-us-china',
    title: 'US–China Strategic Competition',
    region: 'Indo-Pacific & Global',
    category: 'Great Power Relations',
    summary: 'How Washington and Beijing compete across semiconductors, maritime security, global standards, and diplomatic influence while managing deep economic interdependence.',
    readTime: '9 min read',
    lat: 35.0,
    lng: 120.0,
    historicalBackground: 'Following the 1972 Nixon visit and 1979 normalization of diplomatic ties, decades of trade integration—accelerated by China’s 2001 WTO accession—transformed China into the world’s largest manufacturing hub. By the mid-2010s, structural competition replaced assumptions of inevitable political convergence.',
    stakeholders: [
      { name: 'United States', role: 'Incumbent global security guarantor emphasizing alliance networks and frontier tech leadership.' },
      { name: 'People’s Republic of China', role: 'Rising economic and naval power seeking regional primacy and multipolar reform.' },
      { name: 'ASEAN & European Union', role: 'Key trading partners balancing market access against supply-chain de-risking.' },
    ],
    timeline: [
      { year: '1979', event: 'Formal diplomatic relations established between Washington and Beijing.' },
      { year: '2001', event: 'China joins the World Trade Organization, integrating into global supply chains.' },
      { year: '2018–Present', event: 'Tariffs, export controls on advanced semiconductors, and parallel security dialogues.' },
    ],
    politicalEconomicInterests: [
      'Control over frontier technologies including AI compute, quantum research, and biotechnology.',
      'Resilience of maritime trade routes through the South and East China Seas.',
      'Influence over infrastructure financing and digital standards across developing economies.',
    ],
    strategicImportance: 'Together representing over 40% of global GDP, the US–China relationship sets the baseline for global trade rules, climate negotiations, and crisis stability.',
    internationalReactions: [
      'Many middle powers pursue hedging strategies, refusing binary alignment while diversifying supply chains.',
      'European institutions emphasize "de-risking, not decoupling" in strategic sectors.',
    ],
    currentSituation: {
      datedLabel: 'Curated Assessment (2025)',
      summary: 'Both capitals maintain high-level diplomatic and military communication channels to prevent accidental escalation alongside persistent technology restrictions and maritime friction.',
    },
    possibleFutures: [
      'Analytical Scenario A (Managed Competition): Compartmentalized cooperation on climate and macroeconomics alongside ongoing tech bifurcation.',
      'Analytical Scenario B (Deepening Bloc Fragmentation): Tighter export controls, dual technical ecosystems, and elevated risk around Taiwan or the South China Sea.',
    ],
    references: ['U.S. National Security Strategy Archives', 'State Council Information Office White Papers', 'WTO Merchandise Trade Statistics'],
  },
  {
    id: 'geo-russia-ukraine',
    title: 'Russia–Ukraine War & European Security',
    region: 'Europe & Eurasia',
    category: 'Security & Sovereignty',
    summary: 'Origins, territorial stakes, and far-reaching consequences of Europe’s largest armed conflict since 1945 across energy, food security, and alliance architecture.',
    readTime: '10 min read',
    lat: 49.0,
    lng: 32.0,
    historicalBackground: 'After the 1991 dissolution of the Soviet Union, Ukraine declared independence and later surrendered Soviet nuclear weapons under the 1994 Budapest Memorandum. Tensions over Ukraine’s European orientation peaked in 2014 with Russia’s annexation of Crimea and fighting in Donbas, culminating in the full-scale invasion of February 2022.',
    stakeholders: [
      { name: 'Ukraine', role: 'Defending sovereign territory while seeking EU membership and durable security guarantees.' },
      { name: 'Russian Federation', role: 'Asserting sphere-of-influence security claims and opposing NATO eastward enlargement.' },
      { name: 'EU, NATO & Global South States', role: 'Providing financial/military aid (West) or advocating negotiated ceasefires and food-corridor access (Global South).' },
    ],
    timeline: [
      { year: '1994', event: 'Budapest Memorandum affirms Ukraine’s territorial integrity in exchange for nuclear disarmament.' },
      { year: '2014', event: 'Euromaidan revolution, Crimea annexation, and conflict onset in eastern Ukraine.' },
      { year: '2022–Present', event: 'Full-scale invasion, sweeping Western sanctions, and protracted attrition warfare.' },
    ],
    politicalEconomicInterests: [
      'Preservation of the UN Charter prohibition against territorial conquest by force.',
      'Black Sea grain export corridors vital for North African and Middle Eastern food affordability.',
      'European transition away from Russian pipeline gas and rapid expansion of NATO defense spending.',
    ],
    strategicImportance: 'The outcome directly tests post-Cold War European borders, nuclear deterrence norms, and industrial mobilization capacity.',
    internationalReactions: [
      'UN General Assembly resolutions overwhelmingly condemned the invasion while several major developing countries abstained to preserve diplomatic flexibility.',
      'Finland and Sweden ended historic non-alignment to join NATO.',
    ],
    currentSituation: {
      datedLabel: 'Curated Assessment (2025)',
      summary: 'High-intensity positional warfare continues along eastern and southern frontlines amid shifting diplomatic initiatives and sustained economic adaptation on both sides.',
    },
    possibleFutures: [
      'Analytical Scenario A (Frozen Line / Armistice): Protracted ceasefire talks leaving contested territories unresolved without formal recognition.',
      'Analytical Scenario B (Extended Attrition): Multi-year industrial contest shaped by Western aid continuity and Russian wartime economic endurance.',
    ],
    references: ['UN General Assembly Resolution ES-11/1', 'SIPRI Military Expenditure Database', 'OSCE Historical Reports'],
  },
  {
    id: 'geo-middle-east',
    title: 'Middle East Geopolitics & Regional Realignment',
    region: 'Middle East',
    category: 'Regional Order',
    summary: 'Examining shifting Gulf diplomacy, energy transition strategies, proxy networks, and diplomatic normalization efforts across the Arab world, Iran, Turkey, and Israel.',
    readTime: '8 min read',
    lat: 26.0,
    lng: 46.0,
    historicalBackground: 'Modern Middle Eastern borders emerged largely after World War I and the collapse of the Ottoman Empire, followed by Cold War rivalries, the 1979 Iranian Revolution, Gulf wars, and the 2011 Arab uprisings.',
    stakeholders: [
      { name: 'Gulf Cooperation Council (GCC)', role: 'Saudi Arabia, UAE, Qatar, and neighbors balancing economic Vision plans with regional de-escalation.' },
      { name: 'Iran & Aligned Networks', role: 'Projecting asymmetric regional influence across Levant, Iraq, and Red Sea arenas.' },
      { name: 'Turkey, Egypt & External Powers', role: 'Competing and mediating across Mediterranean, Nile, and Eurasian corridors.' },
    ],
    timeline: [
      { year: '1979', event: 'Iranian Revolution reshapes Gulf security calculus and Camp David transforms Egypt–Israel ties.' },
      { year: '2020', event: 'Abraham Accords establish diplomatic ties between Israel, UAE, Bahrain, and Morocco.' },
      { year: '2023–Present', event: 'China-brokered Saudi–Iran restoration tested by acute Gaza and Red Sea crises.' },
    ],
    politicalEconomicInterests: [
      'Post-oil economic diversification, sovereign wealth investment, and Red Sea–Gulf port logistics.',
      'De-escalation of maritime threats that endanger energy exports and tourism.',
      'Diplomatic autonomy allowing Gulf capitals to engage Washington, Beijing, Brussels, and Moscow simultaneously.',
    ],
    strategicImportance: 'The region holds vast hydrocarbon reserves and sits astride the Suez–Red Sea–Hormuz maritime artery connecting Europe and Asia.',
    internationalReactions: [
      'Global powers increasingly view Middle Eastern stability as inseparable from Mediterranean migration, global inflation, and maritime trade.',
    ],
    currentSituation: {
      datedLabel: 'Curated Assessment (2025)',
      summary: 'Regional capitals oscillate between fragile diplomatic de-escalation agreements and acute security escalations tied to Gaza, Lebanon, Syria, and maritime corridors.',
    },
    possibleFutures: [
      'Analytical Scenario A (Diplomatic Architecture): Ceasefire stabilization enables renewed Gulf–Levant trade and reconstruction corridors.',
      'Analytical Scenario B (Segmented Instability): Persistent low-level proxy friction deters long-term regional integration.',
    ],
    references: ['GCC Secretariat Briefs', 'International Crisis Group Middle East Archives'],
  },
  {
    id: 'geo-israel-palestine',
    title: 'Israel–Palestine Conflict: History, Territory & Diplomacy',
    region: 'Middle East',
    category: 'Conflict Analysis',
    summary: 'An evidence-based overview of competing national narratives, borders, legal frameworks, humanitarian imperatives, and the elusive two-state framework.',
    readTime: '10 min read',
    lat: 31.8,
    lng: 35.2,
    historicalBackground: 'Rooted in late 19th- and early 20th-century competing national movements under late Ottoman and British Mandate rule, the 1947 UN Partition Plan preceded the 1948 war, Israeli independence, and the displacement of hundreds of thousands of Palestinians (the Nakba). The 1967 Six-Day War placed the West Bank, East Jerusalem, and Gaza under Israeli military control.',
    stakeholders: [
      { name: 'Israel', role: 'Seeking durable security, regional diplomatic recognition, and sovereign stability.' },
      { name: 'Palestinians (PA, Civil Society & Factions)', role: 'Seeking sovereign self-determination, end to occupation, and viable statehood.' },
      { name: 'UN, Arab Mediators, US & EU', role: 'Mediating ceasefires, humanitarian access, and future governance models.' },
    ],
    timeline: [
      { year: '1947–1948', event: 'UN Resolution 181 Partition Plan; first Arab–Israeli war and refugee crisis.' },
      { year: '1967', event: 'Six-Day War; UN Security Council Resolution 242 establishes land-for-peace principle.' },
      { year: '1993–1995', event: 'Oslo Accords create the Palestinian Authority without resolving final-status borders, Jerusalem, or refugees.' },
    ],
    politicalEconomicInterests: [
      'Security guarantees, border demarcation, water aquifers, and sovereignty over Jerusalem’s holy sites.',
      'Humanitarian reconstruction, governance legitimacy, and economic viability in Gaza and the West Bank.',
    ],
    strategicImportance: 'Few regional conflicts carry comparable symbolic, diplomatic, and legal resonance across global public opinion, Arab politics, and Western foreign policy.',
    internationalReactions: [
      'Broad international consensus continues to reference a negotiated two-state outcome alongside debates over accountability and international humanitarian law.',
    ],
    currentSituation: {
      datedLabel: 'Curated Assessment (2025)',
      summary: 'After devastating post-October 2023 warfare and severe humanitarian displacement, diplomacy focuses on sustained ceasefires, hostage releases, Gaza governance, and long-term political horizons.',
    },
    possibleFutures: [
      'Analytical Scenario A (Renewed Diplomatic Track): Multilateral Arab-backed reconstruction tied to credible governance reform and two-state negotiations.',
      'Analytical Scenario B (Protracted Impasse): Absence of final-status political agreement leaves recurring cycles of insecurity.',
    ],
    references: ['UN Security Council Resolutions 242 & 338', 'ICJ Advisory & Public Records'],
  },
  {
    id: 'geo-iran',
    title: 'Iran and Regional Power Dynamics',
    region: 'Middle East',
    category: 'Regional Power',
    summary: 'Understanding Iran’s domestic institutional structure, nuclear diplomacy, sanctions resilience, and asymmetric regional security doctrine.',
    readTime: '8 min read',
    lat: 32.4,
    lng: 53.7,
    historicalBackground: 'Following the 1953 oil nationalization crisis and the 1979 Islamic Revolution, Iran adopted an anti-hegemonic foreign policy doctrine emphasizing ideological independence and forward deterrence beyond its borders.',
    stakeholders: [
      { name: 'Islamic Republic of Iran', role: 'Balances regime preservation, economic pressure under sanctions, and regional alliance networks.' },
      { name: 'United States, E3 & IAEA', role: 'Monitoring nuclear enrichment thresholds and negotiating non-proliferation limits.' },
      { name: 'Saudi Arabia, China & Russia', role: 'Engaging Tehran via diplomatic normalization, energy trade, and defense cooperation.' },
    ],
    timeline: [
      { year: '1979', event: 'Establishment of the Islamic Republic reshapes Persian Gulf geopolitics.' },
      { year: '2015', event: 'JCPOA nuclear accord signed with P5+1, limiting enrichment in exchange for sanctions relief.' },
      { year: '2018–Present', event: 'US withdrawal from JCPOA followed by renewed sanctions and expanded Iranian nuclear capacity.' },
    ],
    politicalEconomicInterests: [
      'Relief from financial and oil-export sanctions to address domestic inflation and infrastructure needs.',
      'Security along the Strait of Hormuz and preservation of regional deterrent partners.',
    ],
    strategicImportance: 'Iran commands the northern shore of the Strait of Hormuz, through which roughly a fifth of global petroleum liquids pass.',
    internationalReactions: [
      'IAEA inspectors continue calling for full transparency while Asian buyers and regional neighbors calibrate ties carefully.',
    ],
    currentSituation: {
      datedLabel: 'Curated Assessment (2025)',
      summary: 'Tehran faces compounded economic pressures, regional setbacks among allied actors, and critical strategic decisions regarding nuclear diplomacy.',
    },
    possibleFutures: [
      'Analytical Scenario A (Transactional Restraint): Limited diplomatic understandings curbing enrichment in exchange for partial sanctions easing.',
      'Analytical Scenario B (Escalated Deterrence): Heightened proliferation anxiety and direct regional confrontation risks.',
    ],
    references: ['IAEA Verification Reports', 'Chatham House MENA Studies'],
  },
  {
    id: 'geo-nato',
    title: 'NATO and European Defense Architecture',
    region: 'Europe & North America',
    category: 'Alliances',
    summary: 'How the North Atlantic Treaty Organization evolved from Cold War collective defense into a 32-member alliance confronting conventional, cyber, and hybrid threats.',
    readTime: '7 min read',
    lat: 50.8,
    lng: 4.3,
    historicalBackground: 'Founded in April 1949 under the Washington Treaty, NATO anchored collective defense through Article 5 ("an attack on one is an attack on all") throughout the Cold War, later expanding into Central and Eastern Europe.',
    stakeholders: [
      { name: 'United States & Canada', role: 'Nuclear umbrella and strategic airlift/intelligence backbone of the alliance.' },
      { name: 'European Allies (30 Members)', role: 'Rapidly scaling defense industrial production and Eastern flank deterrence.' },
    ],
    timeline: [
      { year: '1949', event: '12 founding nations sign the North Atlantic Treaty in Washington, D.C.' },
      { year: '1999–2004', event: 'Major post-Cold War enlargements integrate Central European and Baltic states.' },
      { year: '2023–2024', event: 'Finland and Sweden accede, doubling NATO’s Arctic and Baltic presence.' },
    ],
    politicalEconomicInterests: [
      'Equitable transatlantic burden-sharing (2%+ GDP defense benchmarks) and interoperable munitions production.',
      'Protection of undersea cables, Baltic sea lanes, and European air-defense networks.',
    ],
    strategicImportance: 'NATO remains the world’s most institutionalized multinational military alliance.',
    internationalReactions: [
      'Critics in Moscow view NATO expansion as a security threat, while Baltic and Nordic capitals view membership as essential deterrence.',
    ],
    currentSituation: {
      datedLabel: 'Curated Assessment (2025)',
      summary: 'Most allies now meet or exceed the 2% GDP defense spending threshold while debating European pillar autonomy and long-term support for Ukraine.',
    },
    possibleFutures: [
      'Analytical Scenario A (Balanced Transatlantic Pillar): Stronger European conventional self-reliance paired with enduring US nuclear deterrence.',
      'Analytical Scenario B (Burden-Sharing Friction): Political disputes over defense commitments test alliance cohesion.',
    ],
    references: ['NATO Strategic Concept 2022', 'Washington Treaty Text'],
  },
  {
    id: 'geo-un',
    title: 'United Nations & Global Multilateral Governance',
    region: 'Global',
    category: 'Institutions',
    summary: 'Evaluating the structure, achievements, and reform dilemmas of the UN system across peacekeeping, humanitarian relief, international law, and Great Power vetoes.',
    readTime: '8 min read',
    lat: 40.7,
    lng: -74.0,
    historicalBackground: 'Created in San Francisco in 1945 out of the lessons of the League of Nations and World War II, the UN united sovereign states around the Charter principles of peace, human rights, and development.',
    stakeholders: [
      { name: '193 Member States (General Assembly)', role: 'Universal deliberative forum representing global sovereign equality.' },
      { name: 'P5 Security Council Members', role: 'US, UK, France, Russia, China holding permanent seats and veto authority.' },
      { name: 'Specialized Agencies', role: 'UNHCR, WHO, WFP, UNESCO, and UNICEF delivering operational global programs.' },
    ],
    timeline: [
      { year: '1945', event: 'UN Charter enters into force with 51 founding states.' },
      { year: '1948', event: 'Adoption of the Universal Declaration of Human Rights.' },
      { year: '2015', event: 'Adoption of the 2030 Sustainable Development Goals (SDGs).' },
    ],
    politicalEconomicInterests: [
      'Preserving humanitarian neutrality, climate-accord monitoring, and global health surveillance.',
      'Reforming Security Council veto paralysis when P5 members themselves are party to conflicts.',
    ],
    strategicImportance: 'Despite diplomatic deadlock on high-security crises, UN agencies remain irreplaceable for refugee protection, aviation/maritime standards, and disease eradication.',
    internationalReactions: [
      'Middle powers increasingly use General Assembly "Uniting for Peace" mechanisms and ICJ referrals to bypass Security Council gridlock.',
    ],
    currentSituation: {
      datedLabel: 'Curated Assessment (2025)',
      summary: 'Following the Pact for the Future, member states face budgetary constraints alongside urgent demand for peacekeeping and humanitarian financing.',
    },
    possibleFutures: [
      'Analytical Scenario A (Incremental Working-Method Reform): Expanded non-permanent seats and tighter veto accountability norms.',
      'Analytical Scenario B (Parallel Minilateralism): States increasingly rely on regional coalitions outside formal UN bodies.',
    ],
    references: ['Charter of the United Nations', 'UN Pact for the Future'],
  },
  {
    id: 'geo-brics',
    title: 'BRICS+ and the Emerging Multipolar Order',
    region: 'Global South',
    category: 'Multipolarity',
    summary: 'Assessing whether an enlarged BRICS+ grouping can reshape global development finance, energy trade, and diplomatic representation for non-Western economies.',
    readTime: '7 min read',
    lat: -15.8,
    lng: -47.9,
    historicalBackground: 'BRIC held its first leaders summit in 2009, adding South Africa in 2010 and expanding in 2024–2025 to include Egypt, Ethiopia, Iran, the UAE, and Indonesia.',
    stakeholders: [
      { name: 'Founding Members (Brazil, Russia, India, China, South Africa)', role: 'Diverse democracies and state-led powers with varied foreign policies.' },
      { name: 'New & Partner States', role: 'Middle-income energy producers and industrializing economies seeking diversified ties.' },
    ],
    timeline: [
      { year: '2009', event: 'Inaugural BRIC summit calls for greater emerging-market voice in IMF/World Bank quotas.' },
      { year: '2014', event: 'New Development Bank established in Shanghai.' },
      { year: '2024–2025', event: 'Historic expansion broadens membership across Africa, the Middle East, and Southeast Asia.' },
    ],
    politicalEconomicInterests: [
      'Reducing exposure to unilateral financial sanctions and dollar-liquidity shocks.',
      'Expanding IMF quota shares and infrastructure lending without Western policy conditionality.',
    ],
    strategicImportance: 'BRICS+ signals growing diplomatic agency across Asia, Africa, and Latin America even where members disagree internally.',
    internationalReactions: [
      'Economists note internal divergences—such as India–China border competition—limit unified political action, while financial payment pilots steadily expand.',
    ],
    currentSituation: {
      datedLabel: 'Curated Assessment (2025)',
      summary: 'Focus centers on cross-border local-currency payment interoperability, commodity trade coordination, and reform of Bretton Woods voting weights.',
    },
    possibleFutures: [
      'Analytical Scenario A (Pragmatic Economic Forum): Steady growth in bilateral local-currency settlement and South–South trade.',
      'Analytical Scenario B (Diluted Consensus): Broad expansion slows unified decision-making on sensitive geopolitical issues.',
    ],
    references: ['New Development Bank Annual Reports', 'IMF Quota Review Documents'],
  },
  {
    id: 'geo-eu',
    title: 'European Union Integration & Strategic Autonomy',
    region: 'Europe',
    category: 'Regional Integration',
    summary: 'From the 1957 Treaty of Rome to a 27-nation single market navigating enlargement, fiscal rules, migration debates, and industrial competitiveness.',
    readTime: '8 min read',
    lat: 48.8,
    lng: 2.3,
    historicalBackground: 'Born from post-WWII determination to bind French and German coal and steel industries together, European integration deepened through the Single Market (1993), the Eurozone (1999), and Eastern enlargement.',
    stakeholders: [
      { name: 'EU Institutions (Commission, Parliament, Council, ECB)', role: 'Regulate single market standards, competition policy, and monetary stability.' },
      { name: '27 Member States & Candidate Countries', role: 'Balance national sovereignty with collective regulatory and budgetary power.' },
    ],
    timeline: [
      { year: '1957', event: 'Treaty of Rome establishes the European Economic Community.' },
      { year: '1992', event: 'Maastricht Treaty creates the European Union and lays groundwork for the Euro.' },
      { year: '2004–Present', event: 'Eastern enlargement and recent crises spur common debt instruments and strategic industrial policy.' },
    ],
    politicalEconomicInterests: [
      'Closing the productivity and venture-capital gap relative to the US while preserving social cohesion.',
      'Managing accession pathways for Ukraine, Moldova, and the Western Balkans.',
    ],
    strategicImportance: 'The EU is one of the world’s three largest economic areas and sets global benchmarks for data privacy, AI regulation, and carbon pricing.',
    internationalReactions: [
      'Global firms routinely adopt EU digital and environmental standards worldwide via the "Brussels Effect".',
    ],
    currentSituation: {
      datedLabel: 'Curated Assessment (2025)',
      summary: 'Debates center on Capital Markets Union, energy affordability for European manufacturing, and qualified-majority voting reforms ahead of future enlargement.',
    },
    possibleFutures: [
      'Analytical Scenario A (Deepened Multi-Speed Union): Core members integrate defense procurement and capital markets faster.',
      'Analytical Scenario B (Eurosceptic Constraint): Domestic political fragmentation slows institutional reform and enlargement.',
    ],
    references: ['Treaty on European Union', 'Draghi Report on European Competitiveness'],
  },
  {
    id: 'geo-south-asia',
    title: 'South Asia Geopolitics: Connectivity, Borders & Multipolarity',
    region: 'South Asia',
    category: 'Regional Order',
    summary: 'How two billion people across India, Pakistan, Bangladesh, Sri Lanka, Nepal, Bhutan, and Maldives navigate maritime routes, domestic transitions, and major-power competition.',
    readTime: '8 min read',
    lat: 24.0,
    lng: 78.0,
    historicalBackground: 'Following the 1947 end of British colonial rule and Partition, South Asia inherited contested boundaries, shared river basins, and deeply intertwined cultures alongside low intra-regional trade.',
    stakeholders: [
      { name: 'India & Pakistan', role: 'Largest regional states whose bilateral impasse has long constrained SAARC cooperation.' },
      { name: 'Bangladesh, Sri Lanka, Nepal, Maldives, Bhutan', role: 'Actively balancing infrastructure ties with both Beijing and New Delhi.' },
    ],
    timeline: [
      { year: '1947', event: 'Independence and Partition establish modern South Asian states.' },
      { year: '1985', event: 'SAARC founded to advance regional trade and cultural cooperation.' },
      { year: '2015–Present', event: 'BIMSTEC, BRI corridors, and bilateral infrastructure projects compete across the Indian Ocean.' },
    ],
    politicalEconomicInterests: [
      'Job creation for young populations through manufacturing, textiles, IT services, and remittances.',
      'Climate adaptation across Himalayan glaciers, Indus-Ganges plains, and low-lying deltas.',
    ],
    strategicImportance: 'South Asia flanks vital Indian Ocean energy lanes linking the Persian Gulf to East Asia.',
    internationalReactions: [
      'Major powers court South Asian states for diplomatic support, supply-chain diversification, and maritime partnerships.',
    ],
    currentSituation: {
      datedLabel: 'Curated Assessment (2025)',
      summary: 'Political transitions in neighboring capitals, debt stabilization efforts, and rising climate extremes underscore both vulnerability and reform potential.',
    },
    possibleFutures: [
      'Analytical Scenario A (Sub-Regional Corridors): Energy and port integration advance bilaterally despite SAARC paralysis.',
      'Analytical Scenario B (Zero-Sum Competition): Major-power rivalry polarizes infrastructure and security ties across smaller states.',
    ],
    references: ['World Bank South Asia Economic Focus', 'SAARC Charter Archives'],
  },
  {
    id: 'geo-india-pakistan',
    title: 'India–Pakistan Relations: History, Kashmir & Deterrence',
    region: 'South Asia',
    category: 'Bilateral Relations',
    summary: 'Examining the historical roots, territorial dispute over Jammu & Kashmir, water-sharing under the Indus Waters Treaty, and nuclear stability dynamics.',
    readTime: '9 min read',
    lat: 33.9,
    lng: 74.8,
    historicalBackground: 'The 1947 Partition triggered one of history’s largest human migrations and an unresolved dispute over Jammu & Kashmir, resulting in wars in 1947–48, 1965, 1971, and the 1999 Kargil crisis.',
    stakeholders: [
      { name: 'India', role: 'Emphasizes bilateralism under the 1972 Simla Agreement and domestic economic rise.' },
      { name: 'Pakistan', role: 'Maintains Kashmir self-determination per UN resolutions and seeks strategic parity.' },
      { name: 'People of Jammu & Kashmir', role: 'Directly affected by security postures, economic isolation, and political uncertainty.' },
    ],
    timeline: [
      { year: '1948–1949', event: 'UN Security Council resolutions call for ceasefire and plebiscite; Line of Control emerges.' },
      { year: '1960', event: 'World Bank-brokered Indus Waters Treaty divides six Himalayan rivers peacefully.' },
      { year: '1998–2021', event: 'Nuclear tests alter deterrence calculus; 2021 LoC ceasefire renewal lowers border violence.' },
    ],
    politicalEconomicInterests: [
      'Sustaining the 2021 Line of Control ceasefire and managing Indus Waters Treaty technical mechanisms.',
      'Unlocking stalled bilateral trade and regional transit potential.',
    ],
    strategicImportance: 'The only pair of nuclear-armed neighbors sharing a dense, contested border and interconnected river system.',
    internationalReactions: [
      'External partners prioritize crisis-management channels and restraint during periods of diplomatic freeze.',
    ],
    currentSituation: {
      datedLabel: 'Curated Assessment (2025)',
      summary: 'Formal bilateral diplomacy remains largely suspended since 2019, though border ceasefire observance and limited multilateral interactions continue.',
    },
    possibleFutures: [
      'Analytical Scenario A (Cold Stability): Managed calm along the LoC with minimal trade or political thaw.',
      'Analytical Scenario B (Incremental Backchannel): Gradual restoration of diplomatic missions and cricket/visa exchanges.',
    ],
    references: ['Indus Waters Treaty (1960)', 'Simla Agreement (1972)', 'UN Security Council Archives'],
  },
  {
    id: 'geo-afghanistan-central-asia',
    title: 'Afghanistan & Central Asia: Connectivity, Security & Water',
    region: 'South & Central Asia',
    category: 'Eurasian Heartland',
    summary: 'How landlocked Central Asian republics and post-2021 Afghanistan navigate connectivity corridors, counter-terrorism, and transboundary river governance.',
    readTime: '8 min read',
    lat: 37.5,
    lng: 66.5,
    historicalBackground: 'At the crossroads of the ancient Silk Road, Central Asia became five independent republics in 1991 while Afghanistan endured decades of Cold War proxy conflict, civil war, US intervention (2001–2021), and the Taliban return to Kabul in August 2021.',
    stakeholders: [
      { name: 'Central Asian Republics (Kazakhstan, Uzbekistan, etc.)', role: 'Pursuing multi-vector diplomacy connecting Europe, China, South Asia, and the Middle East.' },
      { name: 'De Facto Authorities in Kabul', role: 'Seeking international recognition, sanctions easing, and transit revenues amid severe humanitarian needs.' },
      { name: 'Pakistan, Iran, China & Russia', role: 'Focused on border security, trade corridors, and preventing militant spillovers.' },
    ],
    timeline: [
      { year: '1991', event: 'Independence of Kazakhstan, Uzbekistan, Turkmenistan, Kyrgyzstan, and Tajikistan.' },
      { year: '2021', event: 'NATO withdrawal and Taliban takeover of Kabul.' },
      { year: '2023–Present', event: 'Expansion of Middle Corridor (Trans-Caspian) freight routes and Amu Darya water tensions.' },
    ],
    politicalEconomicInterests: [
      'Trans-Afghan rail concepts (Uzbekistan–Afghanistan–Pakistan) and TAPI energy pipelines.',
      'Equitable allocation of Amu Darya and Syr Darya irrigation water under climate stress.',
    ],
    strategicImportance: 'Central Asia bridges Europe, China, Russia, and the Indian Ocean while holding major uranium, gas, and critical mineral deposits.',
    internationalReactions: [
      'No state has formally granted broad multilateral recognition to Kabul’s authorities due to human-rights, women’s education, and counter-terrorism concerns, even as pragmatic trade contacts operate.',
    ],
    currentSituation: {
      datedLabel: 'Curated Assessment (2025)',
      summary: 'Central Asian states have deepened regional summits and Trans-Caspian trade while managing complex border and water negotiations with Afghanistan.',
    },
    possibleFutures: [
      'Analytical Scenario A (Pragmatic Transit): Regional rail and power corridors progress selectively alongside security monitoring.',
      'Analytical Scenario B (Isolated Fragility): Militant threats and water disputes restrict cross-border investment.',
    ],
    references: ['UNAMA Humanitarian & Political Reports', 'Asian Development Bank CAREC Briefs'],
  },
  {
    id: 'geo-china-pakistan',
    title: 'China–Pakistan Relations & CPEC Evolution',
    region: 'South & East Asia',
    category: 'Strategic Partnerships',
    summary: 'Tracing seven decades of diplomatic alignment from early recognition to the China–Pakistan Economic Corridor’s Phase II industrial and debt realities.',
    readTime: '8 min read',
    lat: 30.2,
    lng: 69.3,
    historicalBackground: 'Pakistan was among the earliest countries to recognize the PRC (1950), settling border boundaries in 1963 and constructing the Karakoram Highway. In 2015, CPEC launched as a flagship Belt and Road Initiative corridor.',
    stakeholders: [
      { name: 'Pakistan', role: 'Seeks energy capacity, transport infrastructure, export-zone industrialization, and macroeconomic stability.' },
      { name: 'China', role: 'Seeks western overland access to the Arabian Sea, secure industrial investments, and regional diplomatic alignment.' },
    ],
    timeline: [
      { year: '1963–1978', event: 'Boundary agreement and completion of the Karakoram Highway.' },
      { year: '2015', event: 'Formal launch of CPEC energy and highway investments.' },
      { year: '2023–Present', event: 'Shift toward CPEC Phase II focusing on agriculture, IT, SEZs, and debt/security management.' },
    ],
    politicalEconomicInterests: [
      'Transitioning from power-generation buildouts to export-oriented Special Economic Zones and mineral processing.',
      'Ensuring physical security of personnel and debt sustainability alongside IMF structural programs.',
    ],
    strategicImportance: 'Gwadar Port and overland corridors link western China directly to the Arabian Sea near the Strait of Hormuz.',
    internationalReactions: [
      'Analysts scrutinize power-sector capacity payments, sovereign debt profiles, and regional security implications across South Asia.',
    ],
    currentSituation: {
      datedLabel: 'Curated Assessment (2025)',
      summary: 'Both governments emphasize upgrading CPEC toward green energy, agriculture, and industrial joint ventures while prioritizing security guarantees.',
    },
    possibleFutures: [
      'Analytical Scenario A (Industrial Consolidation): Targeted SEZs and ML-1 rail upgrades improve logistics competitiveness.',
      'Analytical Scenario B (Cautious Pacing): Fiscal constraints and security concerns limit new large-scale capital commitments.',
    ],
    references: ['CPEC Authority Public Documents', 'IMF Pakistan Country Reports'],
  },
  {
    id: 'geo-indo-pacific',
    title: 'Indo-Pacific Security: Quad, AUKUS & ASEAN Centrality',
    region: 'Indo-Pacific',
    category: 'Maritime Security',
    summary: 'How naval partnerships, South China Sea territorial disputes, and Southeast Asian diplomacy shape the 21st century’s primary economic theater.',
    readTime: '8 min read',
    lat: 12.5,
    lng: 114.0,
    historicalBackground: 'As East and Southeast Asia became the world’s fastest-growing manufacturing engine, sea lanes from the Malacca Strait to the East China Sea assumed global importance.',
    stakeholders: [
      { name: 'Quad (US, Japan, India, Australia) & AUKUS', role: 'Coordinating maritime domain awareness, vaccine/tech initiatives, and submarine deterrence.' },
      { name: 'ASEAN (10 Member States)', role: 'Prioritizing economic integration and a South China Sea Code of Conduct.' },
      { name: 'China', role: 'Expanding blue-water naval capabilities and asserting maritime claims.' },
    ],
    timeline: [
      { year: '2016', event: 'Permanent Court of Arbitration issues ruling on South China Sea maritime entitlements.' },
      { year: '2021', event: 'AUKUS trilateral security partnership announced.' },
      { year: '2024–Present', event: 'Heightened maritime friction around Second Thomas Shoal alongside ASEAN trade growth.' },
    ],
    politicalEconomicInterests: [
      'Unimpeded freedom of navigation for over $3 trillion in annual maritime commerce.',
      'Fisheries protection, offshore energy rights, and submarine data-cable resilience.',
    ],
    strategicImportance: 'The Indo-Pacific encompasses over half of global population and major maritime chokepoints.',
    internationalReactions: [
      'Most ASEAN states welcome economic engagement from all sides while avoiding formal military bloc commitments.',
    ],
    currentSituation: {
      datedLabel: 'Curated Assessment (2025)',
      summary: 'Coast guard standoffs in contested reefs coexist with high-volume regional trade under RCEP and bilateral defense modernization.',
    },
    possibleFutures: [
      'Analytical Scenario A (Deterrence Without Conflict): Maritime friction stays below armed conflict via crisis hotlines and ASEAN diplomacy.',
      'Analytical Scenario B (Escalatory Incident): Accidental collision triggers acute regional security crisis.',
    ],
    references: ['UNCLOS Legal Framework', 'ASEAN Outlook on the Indo-Pacific'],
  },
  {
    id: 'geo-global-trade',
    title: 'Global Trade Wars, Friend-Shoring & Supply Chains',
    region: 'Global',
    category: 'Geo-Economics',
    summary: 'How tariffs, industrial subsidies, and resilience mandates are transforming thirty years of hyper-globalization into regionalized trade networks.',
    readTime: '8 min read',
    lat: 46.2,
    lng: 6.1,
    historicalBackground: 'The 1995 creation of the WTO lowered tariffs globally and enabled hyper-specialized cross-border value chains. Post-2018 trade friction, pandemic disruptions, and geopolitical shocks shifted priorities from pure cost efficiency to resilience.',
    stakeholders: [
      { name: 'WTO & Regional Blocs (RCEP, USMCA, EU, AfCFTA)', role: 'Navigating dispute-settlement reform and regional rules of origin.' },
      { name: 'Connector Economies (Mexico, Vietnam, India, Poland)', role: 'Capturing assembly and intermediate-goods diversification.' },
    ],
    timeline: [
      { year: '1995', event: 'World Trade Organization replaces GATT.' },
      { year: '2018', event: 'Major bilateral tariff escalations signal shift toward strategic industrial policy.' },
      { year: '2022–Present', event: 'CHIPS Acts, green subsidies, and friend-shoring reshape manufacturing investment.' },
    ],
    politicalEconomicInterests: [
      'Domestic manufacturing employment vs. consumer price stability.',
      'Preventing single-country concentration in batteries, pharmaceuticals, and rare earths.',
    ],
    strategicImportance: 'Trade architecture determines economic convergence for developing nations and inflation stability for consumers.',
    internationalReactions: [
      'Trade economists show intermediate goods still flow indirectly through third-country "connector" hubs rather than collapsing outright.',
    ],
    currentSituation: {
      datedLabel: 'Curated Assessment (2025)',
      summary: 'Goods trade grows modestly while digital services trade expands rapidly alongside heightened tariff threats and subsidy competition.',
    },
    possibleFutures: [
      'Analytical Scenario A (Polycentric Trade): Regional trade agreements thrive even as strategic goods face selective tariffs.',
      'Analytical Scenario B (Broad Protectionism): Retaliatory tariff spirals slow global productivity growth.',
    ],
    references: ['WTO World Trade Report', 'UNCTAD Global Investment Trends'],
  },
  {
    id: 'geo-energy-politics',
    title: 'Energy Geopolitics: Oil, LNG & Critical Minerals',
    region: 'Global',
    category: 'Resources & Climate',
    summary: 'Why the clean-energy transition does not end resource geopolitics—shifting leverage from oil wells toward copper, lithium, cobalt, and grid manufacturing.',
    readTime: '8 min read',
    lat: 25.3,
    lng: 51.5,
    historicalBackground: 'Throughout the 20th century, oil chokepoints and OPEC production quotas defined energy security. Today, LNG flexibility and clean-tech mineral processing sit alongside traditional petroleum.',
    stakeholders: [
      { name: 'OPEC+ & LNG Exporters (US, Qatar, Australia)', role: 'Managing global oil spare capacity and flexible seaborne gas supply.' },
      { name: 'Critical Mineral Producers & Refiners', role: 'Chile, DRC, Indonesia, Australia, and China’s dominant refining ecosystems.' },
    ],
    timeline: [
      { year: '1973', event: 'Oil embargo establishes modern energy-security institutions like the IEA.' },
      { year: '2010s', event: 'US shale revolution transforms North America into a top oil and LNG exporter.' },
      { year: '2022–Present', event: 'Clean-tech supply chains and grid storage emerge as core national-security priorities.' },
    ],
    politicalEconomicInterests: [
      'Balancing affordable baseload power with decarbonization commitments.',
      'Resource nationalism and local mineral refining value-addition in producing nations.',
    ],
    strategicImportance: 'Energy access dictates industrial competitiveness, military logistics, and household cost of living.',
    internationalReactions: [
      'Developing nations insist energy transitions must account for poverty reduction and reliable grid finance.',
    ],
    currentSituation: {
      datedLabel: 'Curated Assessment (2025)',
      summary: 'Global oil demand plateaus in OECD economies while rising in developing Asia, accompanied by surging solar, battery, and data-center electricity demand.',
    },
    possibleFutures: [
      'Analytical Scenario A (Dual-Track Transition): Diversified mineral supply chains coexist with competitive LNG and renewable buildouts.',
      'Analytical Scenario B (Mineral Bottlenecks): Export restrictions on processed minerals slow grid electrification.',
    ],
    references: ['International Energy Agency World Energy Outlook', 'IEA Critical Minerals Review'],
  },
  {
    id: 'geo-international-diplomacy',
    title: 'Modern International Diplomacy & Track-II Mediation',
    region: 'Global',
    category: 'Statecraft',
    summary: 'How summitry, middle-power mediation, economic statecraft, and digital public diplomacy operate in a fragmented world.',
    readTime: '7 min read',
    lat: 48.2,
    lng: 16.3,
    historicalBackground: 'Modern diplomatic norms—ambassadorial immunity and sovereign equality—trace back to the 1648 Peace of Westphalia and the 1961 Vienna Convention on Diplomatic Relations.',
    stakeholders: [
      { name: 'Foreign Ministries & Envoys', role: 'Conducting bilateral negotiations, consular protection, and treaty drafting.' },
      { name: 'Active Middle-Power Mediators', role: 'Qatar, Oman, Norway, Turkey, and Switzerland hosting sensitive ceasefires and talks.' },
    ],
    timeline: [
      { year: '1648', event: 'Peace of Westphalia codifies territorial sovereignty norms.' },
      { year: '1961', event: 'Vienna Convention codifies modern diplomatic privileges and immunities.' },
      { year: '2020s', event: 'Rise of issue-specific minilateral coalitions and middle-power shuttle diplomacy.' },
    ],
    politicalEconomicInterests: [
      'Preventing crisis miscalculation through backchannels when formal ties are strained.',
      'Aligning trade, climate, and diaspora interests across overlapping multilateral summits.',
    ],
    strategicImportance: 'Effective diplomacy lowers the catastrophic human and economic costs of interstate conflict.',
    internationalReactions: [
      'Smaller states increasingly leverage niche expertise—cyber norms, mediation, maritime law—to punch above their demographic weight.',
    ],
    currentSituation: {
      datedLabel: 'Curated Assessment (2025)',
      summary: 'Diplomatic mediation has become more decentralized, with non-Western capitals playing pivotal roles in hostage, grain, and ceasefire negotiations.',
    },
    possibleFutures: [
      'Analytical Scenario A (Networked Diplomacy): Flexible issue coalitions solve targeted transnational challenges.',
      'Analytical Scenario B (Erosion of Norms): Disregard for diplomatic conventions undermines mediation trust.',
    ],
    references: ['Vienna Convention on Diplomatic Relations (1961)', 'Geneva Centre for Security Policy'],
  },
  {
    id: 'geo-power-transitions',
    title: 'Global Power Transitions: Unipolarity to Multipolarity',
    region: 'Global',
    category: 'IR Theory & Strategy',
    summary: 'Understanding how international orders shift—comparing 19th-century Concert politics, the Cold War, the 1990s unipolar moment, and today’s asymmetric multipolar world.',
    readTime: '9 min read',
    lat: 28.6,
    lng: 77.2,
    historicalBackground: 'International relations scholars analyze power transitions through shifts in GDP, demographics, military reach, and institutional legitimacy—from British naval primacy to post-1945 bipolarity and post-1991 US predominance.',
    stakeholders: [
      { name: 'United States', role: 'Retains unmatched global military logistics, reserve currency depth, and university/tech ecosystems.' },
      { name: 'China, EU, India & Regional Powers', role: 'Shaping economic, regional, and technological outcomes across their respective theaters.' },
    ],
    timeline: [
      { year: '1945–1991', event: 'Bipolar Cold War order structured around US and Soviet blocs.' },
      { year: '1991–2008', event: 'Unipolar era of Western institutional expansion and globalization.' },
      { year: '2008–Present', event: 'Financial crisis, China’s rise, India’s growth, and middle-power assertiveness define multipolarity.' },
    ],
    politicalEconomicInterests: [
      'Updating global governance institutions without triggering systemic war.',
      'Managing demographic aging in East Asia/Europe alongside youth booms in Africa and South Asia.',
    ],
    strategicImportance: 'Power transitions historically carry heightened uncertainty unless rising and established powers build credible guardrails.',
    internationalReactions: [
      'Scholars emphasize "multi-alignment": middle powers partner selectively on trade, tech, and defense without rigid ideological camps.',
    ],
    currentSituation: {
      datedLabel: 'Curated Assessment (2025)',
      summary: 'Power is distributed asymmetrically—unipolar in some military logistics, bipolar in frontier AI/tech competition, and genuinely multipolar in trade and regional diplomacy.',
    },
    possibleFutures: [
      'Analytical Scenario A (Concerted Multipolarity): Shared restraint rules manage competition across major capitals.',
      'Analytical Scenario B (Zero-Sum Disorder): Institutional decay leaves regional flashpoints without effective diplomatic guardrails.',
    ],
    references: ['Foreign Affairs Systemic Order Essays', 'World Bank Long-Term Growth Projections'],
  },
];

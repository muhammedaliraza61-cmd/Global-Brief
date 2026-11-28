import { NewsArticle, NewsCategory } from '../types';
import heroBriefingImg from '../assets/images/hero_global_briefing_1795858791067.jpg';
import diplomacyImg from '../assets/images/news_diplomacy_summit_1795858790025.jpg';
import maritimeImg from '../assets/images/news_maritime_trade_1795858790646.jpg';
import historySilkImg from '../assets/images/history_silk_road_1795858791330.jpg';
import economyBankImg from '../assets/images/economy_central_bank_1795858791653.jpg';

export const NEWS_CATEGORIES: NewsCategory[] = [
  'World',
  'Politics',
  'International Relations',
  'Economy',
  'Technology',
  'Science',
  'Environment',
  'Security',
  'Diplomacy',
  'South Asia',
  'Middle East',
  'Europe',
  'Africa',
  'North America',
  'Latin America',
  'East Asia',
];

export const CURATED_NEWS_BRIEFS: NewsArticle[] = [
  {
    id: 'brief-red-sea-corridors',
    headline: 'Maritime Trade Corridors & Strategic Chokepoints: How Supply Chains Reroute Under Pressure',
    imageUrl: maritimeImg,
    plateStyle: 'maritime',
    publishedAt: '2025-02-14T09:00:00Z',
    source: 'INSIGHT Editorial Desk (Curated Brief)',
    country: 'Egypt & Yemen',
    region: 'Middle East',
    category: 'International Relations',
    summary:
      'Commercial container shipping through the Bab el-Mandeb Strait and Suez Canal remains sensitive to regional security tensions, prompting long-term diversions around the Cape of Good Hope.',
    keyDevelopments: [
      'Shipping alliances continue balancing transit insurance premiums against longer southern Atlantic and Indian Ocean routes.',
      'Alternative rail-and-port corridors across the Arabian Peninsula and Central Asia are receiving heightened diplomatic attention.',
      'European and Asian manufacturers have adjusted inventory buffers from pure just-in-time models toward regional redundancy.',
    ],
    backgroundContext:
      'Roughly 12% of global seaborne trade historically transits the Suez Canal, linking Mediterranean ports with the Indian Ocean. Disruptions around chokepoints such as Bab el-Mandeb and the Strait of Hormuz ripple rapidly into freight rates and energy delivery timelines.',
    whyItMatters:
      'Maritime chokepoint security illustrates how localized regional conflicts directly reshape global inflation, industrial supply chains, and naval coalition diplomacy.',
    relatedIds: ['brief-central-bank-divergence', 'brief-indo-pacific-semiconductors'],
    sourceUrl: 'https://unctad.org/topic/transport-and-trade-logistics',
    isLive: false,
  },
  {
    id: 'brief-diplomacy-multilateral-reform',
    headline: 'UN Security Council Reform Debates Intensify Across Global South Coalitions',
    imageUrl: diplomacyImg,
    plateStyle: 'diplomacy',
    publishedAt: '2025-02-10T11:30:00Z',
    source: 'INSIGHT Editorial Desk (Curated Brief)',
    country: 'United States (UN HQ)',
    region: 'North America',
    category: 'Diplomacy',
    summary:
      'African, Latin American, and Asian diplomatic blocs are renewing proposals to expand permanent and non-permanent representation on the UN Security Council.',
    keyDevelopments: [
      'The African Union Ezulwini Consensus maintains its call for two permanent seats with full prerogatives alongside expanded elected seats.',
      'Middle powers emphasize working-method reforms, including greater transparency around veto explanations in the General Assembly.',
      'Major powers remain divided over enlargement formulas, ensuring institutional reform proceeds incrementally.',
    ],
    backgroundContext:
      'Established in 1945 with five permanent veto-holding members (P5), the Security Council reflects the post-World War II distribution of power rather than contemporary demographic and economic weight.',
    whyItMatters:
      'Debates over UN governance shape the legitimacy of peacekeeping, sanctions regimes, and multilateral conflict resolution in an increasingly multipolar world.',
    relatedIds: ['brief-brics-financial-channels', 'brief-south-asia-connectivity'],
    sourceUrl: 'https://www.un.org/en/about-us',
    isLive: false,
  },
  {
    id: 'brief-central-bank-divergence',
    headline: 'Monetary Policy Divergence & Sovereign Debt Pressures in Emerging Markets',
    imageUrl: economyBankImg,
    plateStyle: 'economy',
    publishedAt: '2025-02-08T08:15:00Z',
    source: 'INSIGHT Editorial Desk (Curated Brief)',
    country: 'Switzerland (BIS)',
    region: 'Europe',
    category: 'Economy',
    summary:
      'As major central banks calibrate interest-rate paths against sticky services inflation, developing economies face higher debt-servicing costs and currency volatility.',
    keyDevelopments: [
      'External sovereign bond maturities across frontier markets require careful coordination with IMF and bilateral creditors.',
      'Central banks in East Asia and Latin America have calibrated domestic rate cycles independently to protect foreign exchange reserves.',
      'Discussions over SDR rechanneling and multilateral development bank capital adequacy remain central to G20 finance tracks.',
    ],
    backgroundContext:
      'Following rapid post-2021 global monetary tightening, elevated real yields in reserve currencies tightened global dollar liquidity, disproportionately testing countries with high external borrowing.',
    whyItMatters:
      'Debt sustainability determines whether emerging states can fund infrastructure, climate adaptation, and public education without fiscal crises.',
    relatedIds: ['brief-red-sea-corridors', 'brief-brics-financial-channels'],
    sourceUrl: 'https://www.imf.org/en/Publications/WEO',
    isLive: false,
  },
  {
    id: 'brief-indo-pacific-semiconductors',
    headline: 'Semiconductor Fabrication & Critical Minerals Drive Indo-Pacific Strategic Competition',
    imageUrl: heroBriefingImg,
    plateStyle: 'globe',
    publishedAt: '2025-02-05T14:00:00Z',
    source: 'INSIGHT Editorial Desk (Curated Brief)',
    country: 'Taiwan, Japan & South Korea',
    region: 'East Asia',
    category: 'Technology',
    summary:
      'Advanced logic chip manufacturing, export controls, and critical mineral refining have turned industrial policy into a core instrument of national security.',
    keyDevelopments: [
      'Japan, the United States, and European states have deployed subsidies to diversify fabrication capacity outside single chokepoints.',
      'Export restrictions on extreme ultraviolet lithography and AI accelerators underscore technological decoupling in strategic sectors.',
      'Southeast Asian economies—including Malaysia and Vietnam—are attracting packaging, testing, and assembly investments.',
    ],
    backgroundContext:
      'Sub-5-nanometer semiconductor production relies on an extraordinarily concentrated global supply chain spanning Dutch lithography, Japanese specialty chemicals, American EDA software, and Taiwanese foundries.',
    whyItMatters:
      'Control over compute infrastructure underpins economic productivity, defense systems, and frontier artificial intelligence capabilities.',
    relatedIds: ['brief-red-sea-corridors', 'brief-eu-industrial-transition'],
    sourceUrl: 'https://www.oecd.org/en/topics/semiconductors.html',
    isLive: false,
  },
  {
    id: 'brief-south-asia-connectivity',
    headline: 'South Asia Climate Resilience, Water Treaties & Cross-Border Energy Grids',
    imageUrl: historySilkImg,
    plateStyle: 'history',
    publishedAt: '2025-02-02T07:45:00Z',
    source: 'INSIGHT Editorial Desk (Curated Brief)',
    country: 'Pakistan, India & Nepal',
    region: 'South Asia',
    category: 'South Asia',
    summary:
      'Glacial melt variability, monsoon extremes, and growing electricity demand are testing South Asia’s river treaties and regional infrastructure planning.',
    keyDevelopments: [
      'Hydrological stress across the Indus and Ganges-Brahmaputra basins is prompting technical review of flood warning and storage infrastructure.',
      'Nepal, Bhutan, Bangladesh, and India have expanded limited cross-border hydroelectric power trade arrangements.',
      'Urban heatwaves and agricultural irrigation efficiency remain urgent priorities for policymakers across the subcontinent.',
    ],
    backgroundContext:
      'Home to nearly two billion people, South Asia combines dense river-valley agriculture with rapid urbanization and fragile Himalayan watersheds.',
    whyItMatters:
      'Water governance and grid cooperation represent critical avenues for human security, food stability, and regional diplomacy.',
    relatedIds: ['brief-diplomacy-multilateral-reform', 'brief-cop-climate-finance'],
    sourceUrl: 'https://www.worldbank.org/en/region/sar',
    isLive: false,
  },
  {
    id: 'brief-eu-industrial-transition',
    headline: 'European Strategic Autonomy: Defense Procurement, Energy Security & Green Competitiveness',
    imageUrl: diplomacyImg,
    plateStyle: 'diplomacy',
    publishedAt: '2025-01-29T16:20:00Z',
    source: 'INSIGHT Editorial Desk (Curated Brief)',
    country: 'European Union (Brussels)',
    region: 'Europe',
    category: 'Europe',
    summary:
      'EU member states are balancing decarbonization targets and industrial competitiveness while expanding joint defense production capacity.',
    keyDevelopments: [
      'Liquefied natural gas terminals and renewable buildouts have reduced historical pipeline reliance on a single supplier.',
      'Debates over joint EU defense bonds and industrial state-aid rules highlight tensions between fiscal discipline and strategic urgency.',
      'The Carbon Border Adjustment Mechanism (CBAM) is reshaping trade negotiations with heavy-industry exporters worldwide.',
    ],
    backgroundContext:
      'Since 2022, Europe has undergone its fastest energy-sourcing realignment in decades alongside renewed integration in defense logistics.',
    whyItMatters:
      'EU regulatory standards and capital markets exert global reach across trade rules, climate policy, and technology governance.',
    relatedIds: ['brief-indo-pacific-semiconductors', 'brief-central-bank-divergence'],
    sourceUrl: 'https://commission.europa.eu',
    isLive: false,
  },
  {
    id: 'brief-brics-financial-channels',
    headline: 'Expanded BRICS+ Membership Explores Local-Currency Trade & Multipolar Diplomacy',
    imageUrl: economyBankImg,
    plateStyle: 'economy',
    publishedAt: '2025-01-25T10:00:00Z',
    source: 'INSIGHT Editorial Desk (Curated Brief)',
    country: 'Brazil, Russia, India, China, South Africa+',
    region: 'Latin America',
    category: 'World',
    summary:
      'Following recent membership expansion, BRICS+ governments are prioritizing bilateral local-currency settlement mechanisms and New Development Bank lending.',
    keyDevelopments: [
      'Member priorities differ sharply between non-aligned middle powers seeking trade hedging and states facing Western sanctions.',
      'The New Development Bank focuses on infrastructure financing in member countries using a mix of reserve and local currencies.',
      'Analysts note that structural reserve-currency dominance changes slowly due to deep capital-market liquidity requirements.',
    ],
    backgroundContext:
      'Originally coined as an investment acronym in 2001, BRICS evolved into an annual diplomatic summit grouping major emerging economies across four continents.',
    whyItMatters:
      'The grouping illustrates how emerging powers pursue institutional diversification without necessarily forming a unified military or ideological bloc.',
    relatedIds: ['brief-diplomacy-multilateral-reform', 'brief-central-bank-divergence'],
    sourceUrl: 'https://www.ndb.int',
    isLive: false,
  },
  {
    id: 'brief-african-continental-trade',
    headline: 'African Continental Free Trade Area (AfCFTA) Advances Customs & Digital Corridor Pilots',
    imageUrl: maritimeImg,
    plateStyle: 'maritime',
    publishedAt: '2025-01-21T13:10:00Z',
    source: 'INSIGHT Editorial Desk (Curated Brief)',
    country: 'Ghana, Kenya & Nigeria',
    region: 'Africa',
    category: 'Africa',
    summary:
      'African policymakers are working to reduce non-tariff barriers, harmonize customs documentation, and expand cross-border payment settlement systems.',
    keyDevelopments: [
      'The Pan-African Payment and Settlement System (PAPSS) lowers reliance on third-party foreign currencies for intra-African commerce.',
      'Transport infrastructure gaps—rail gauges, port dwell times, and border checkpoints—remain the primary bottleneck to intra-regional trade.',
      'Demographic growth positions Africa as a decisive consumer and workforce market across the 21st century.',
    ],
    backgroundContext:
      'Intra-African trade has historically accounted for roughly 15–18% of total continental trade, well below levels in Europe or East Asia.',
    whyItMatters:
      'Industrial value-addition within Africa could transform global raw-material supply chains and regional economic resilience.',
    relatedIds: ['brief-red-sea-corridors', 'brief-cop-climate-finance'],
    sourceUrl: 'https://au-afcfta.org',
    isLive: false,
  },
  {
    id: 'brief-cop-climate-finance',
    headline: 'Global Climate Finance Architecture Balances Adaptation Funding & Clean-Grid Investment',
    imageUrl: heroBriefingImg,
    plateStyle: 'globe',
    publishedAt: '2025-01-18T15:00:00Z',
    source: 'INSIGHT Editorial Desk (Curated Brief)',
    country: 'Global Multilateral Track',
    region: 'Latin America',
    category: 'Environment',
    summary:
      'International negotiators continue debating how public concessional capital and private institutional finance can scale grid modernization in developing nations.',
    keyDevelopments: [
      'Operationalizing the Loss and Damage Fund focuses attention on grants rather than debt-creating loans for climate-vulnerable states.',
      'Solar and battery manufacturing cost declines have accelerated renewable deployment even in grids facing financing bottlenecks.',
      'Methane abatement and deforestation monitoring via satellite telemetry are gaining traction in verification frameworks.',
    ],
    backgroundContext:
      'Transitioning global energy systems requires trillions in annual investment, yet capital costs in developing economies remain significantly higher than in OECD markets.',
    whyItMatters:
      'Climate finance sits at the intersection of North-South diplomacy, sovereign debt, and industrial competitiveness.',
    relatedIds: ['brief-south-asia-connectivity', 'brief-african-continental-trade'],
    sourceUrl: 'https://unfccc.int',
    isLive: false,
  },
  {
    id: 'brief-arctic-security-science',
    headline: 'Polar Shipping Routes & Scientific Monitoring Reshape High-North Geopolitics',
    imageUrl: historySilkImg,
    plateStyle: 'globe',
    publishedAt: '2025-01-14T12:00:00Z',
    source: 'INSIGHT Editorial Desk (Curated Brief)',
    country: 'Norway, Canada & Arctic Rim',
    region: 'Europe',
    category: 'Science',
    summary:
      'Accelerating Arctic sea-ice retreat is extending seasonal navigation windows while testing scientific cooperation frameworks among polar states.',
    keyDevelopments: [
      'Satellite altimetry and autonomous ocean gliders track permafrost methane release and Atlantic thermohaline circulation shifts.',
      'Nordic NATO integration has reshaped northern European maritime surveillance and search-and-rescue coordination.',
      'Environmental scientists warn that polar ice-breaker traffic increases black-carbon deposition risks on fragile snowpack.',
    ],
    backgroundContext:
      'For decades after the 1996 Ottawa Declaration, the Arctic Council maintained high-latitude scientific cooperation despite broader geopolitical tensions.',
    whyItMatters:
      'Polar warming affects global sea levels, mid-latitude weather patterns, and emerging trans-Eurasian maritime logistics.',
    relatedIds: ['brief-eu-industrial-transition', 'brief-cop-climate-finance'],
    sourceUrl: 'https://arctic-council.org',
    isLive: false,
  },
  {
    id: 'brief-ai-governance-security',
    headline: 'International AI Safety Frameworks & Cyber-Resilience Standards Gain Momentum',
    imageUrl: heroBriefingImg,
    plateStyle: 'globe',
    publishedAt: '2025-01-11T09:40:00Z',
    source: 'INSIGHT Editorial Desk (Curated Brief)',
    country: 'Global Tech Governance',
    region: 'North America',
    category: 'Security',
    summary:
      'Governments across North America, Europe, and Asia are building testing institutes to evaluate frontier model risks, critical-infrastructure cyber defense, and provenance.',
    keyDevelopments: [
      'Bilateral mutual-recognition agreements between national AI safety institutes aim to avoid fragmented technical evaluation standards.',
      'Energy utilities and telecom operators are upgrading zero-trust defenses against automated vulnerability scanning.',
      'Developing countries emphasize equitable access to compute, multilingual datasets, and public-interest AI applications.',
    ],
    backgroundContext:
      'Unlike nuclear treaties built around physical fissile materials, governing dual-use software weights and distributed cloud compute presents novel verification challenges.',
    whyItMatters:
      'Technical standards established now will shape digital trade, election integrity, and automated cybersecurity for decades.',
    relatedIds: ['brief-indo-pacific-semiconductors', 'brief-diplomacy-multilateral-reform'],
    sourceUrl: 'https://www.unesco.org/en/artificial-intelligence',
    isLive: false,
  },
];

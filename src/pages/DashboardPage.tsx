import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Compass,
  Globe,
  History,
  Landmark,
  Newspaper,
  RefreshCw,
  Search,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { COUNTRY_PROFILES } from '../data/countriesData';
import { ECONOMY_TOPICS, THINK_TANK_ESSAYS } from '../data/economyAndThinkTankData';
import { GEOPOLITICS_EXPLAINERS } from '../data/geopoliticsData';
import { HISTORY_TOPICS } from '../data/historyData';
import { CountryFlagEmblem, EditorialMedia } from '../components/EditorialMedia';
import { Globe3D, GlobeMarker } from '../components/Globe3D';

export const DashboardPage: React.FC = () => {
  const {
    state,
    allNews,
    liveAvailable,
    newsLoading,
    refreshLiveNews,
    navigateWithSelection,
    setIsSearchOpen,
  } = useApp();

  const [selectedGlobeId, setSelectedGlobeId] = useState<string | null>(GEOPOLITICS_EXPLAINERS[0].id);

  // Rotate Country & Historical Event deterministically by day of month
  const dayOfMonth = new Date().getDate();
  const countryOfDay = COUNTRY_PROFILES[dayOfMonth % COUNTRY_PROFILES.length];
  const historyOfDay = HISTORY_TOPICS[dayOfMonth % HISTORY_TOPICS.length];

  const globeMarkers = useMemo<GlobeMarker[]>(
    () =>
      GEOPOLITICS_EXPLAINERS.slice(0, 12).map((g, idx) => ({
        id: g.id,
        label: g.title,
        region: g.region,
        category: g.category,
        lat: g.lat,
        lng: g.lng,
        tone: idx % 2 === 0 ? 'gold' : 'emerald',
      })),
    []
  );

  const selectedExplainer =
    GEOPOLITICS_EXPLAINERS.find((g) => g.id === selectedGlobeId) || GEOPOLITICS_EXPLAINERS[0];

  // Prioritize preferred regions when sorting dashboard headlines
  const prioritizedNews = useMemo(() => {
    const prefs = new Set(state.profile.preferredRegions.map((r) => r.toLowerCase()));
    return [...allNews].sort((a, b) => {
      const aPref = prefs.has(a.region.toLowerCase()) ? 1 : 0;
      const bPref = prefs.has(b.region.toLowerCase()) ? 1 : 0;
      if (aPref !== bPref) return bPref - aPref;
      return Date.parse(b.publishedAt) - Date.parse(a.publishedAt);
    });
  }, [allNews, state.profile.preferredRegions]);

  const leadHeadline = prioritizedNews[0];
  const topHeadlines = prioritizedNews.slice(1, 5);
  const recentEssays = THINK_TANK_ESSAYS.slice(0, 3);
  const trendingTopics = [
    'Maritime Chokepoints',
    'Semiconductor Geopolitics',
    'BRICS+ Multipolarity',
    'Indus Water Diplomacy',
    'Clean Energy Minerals',
    'Central Bank Divergence',
  ];

  const globalTimelinePreview = useMemo(
    () => [
      { period: 'c. 2600 BCE', title: 'Indus Valley Urbanism', id: 'hist-indus-valley' },
      { period: '750–1258 CE', title: 'Islamic Golden Age', id: 'hist-islamic-golden-age' },
      { period: '1760–1914', title: 'Industrial Revolution', id: 'hist-industrial-revolution' },
      { period: '1945–1975', title: 'Post-WWII UN & Decolonization', id: 'hist-decolonization' },
      { period: '1991–Present', title: 'Multipolarity & AI Transition', id: 'hist-digital-ai-era' },
    ],
    []
  );

  return (
    <div className="space-y-10 animate-editorial">
      {/* Masthead & Personalized Welcome */}
      <section className="rounded-2xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C5A66A]">
              International Affairs • Geopolitics • World History
            </div>
            <h1 className="font-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-[#174C3C] dark:text-[#F7F6F0]">
              Welcome back, {state.profile.displayName}.
            </h1>
            <p className="text-sm sm:text-base text-[#252B29]/75 dark:text-[#ECEBE4]/75 leading-relaxed">
              Your global intelligence desk is tailored to{' '}
              <span className="font-semibold text-[#174C3C] dark:text-[#A7BDAA]">
                {state.profile.preferredRegions.slice(0, 3).join(', ') || 'Global Affairs'}
              </span>
              . Read verified dispatches, inspect geopolitical corridors in 3D, and trace present events to their historical roots.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg border border-[#E2DFD5] dark:border-[#22342D] bg-[#F7F6F0] dark:bg-[#1A2A24] px-4 py-2.5 text-xs font-semibold hover:border-[#C5A66A] transition-colors"
            >
              <Search className="h-3.5 w-3.5 text-[#174C3C] dark:text-[#C5A66A]" />
              <span>Quick Global Search</span>
            </button>
            <button
              type="button"
              onClick={() => navigateWithSelection('ai')}
              className="inline-flex items-center gap-2 rounded-lg bg-[#174C3C] px-4 py-2.5 text-xs font-semibold text-[#F7F6F0] hover:bg-[#123c2f] transition-colors"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#C5A66A]" />
              <span>Ask INSIGHT AI</span>
            </button>
          </div>
        </div>

        {/* Breaking / Feed Status Strip */}
        <div className="mt-6 pt-4 border-t border-[#E2DFD5] dark:border-[#22342D] flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2.5">
            <span className="font-semibold uppercase tracking-wider text-[#174C3C] dark:text-[#C5A66A]">
              {liveAvailable ? 'Live Wire Dispatch' : 'Curated Briefs Active'}
            </span>
            <span className="text-[#252B29]/65 dark:text-[#ECEBE4]/65">
              {liveAvailable
                ? 'Aggregated from verified BBC World, Al Jazeera, and UN News feeds.'
                : 'Live RSS unavailable in sandbox — displaying clearly labeled curated background briefs.'}
            </span>
          </div>
          <button
            type="button"
            onClick={() => void refreshLiveNews()}
            disabled={newsLoading}
            className="inline-flex items-center gap-1.5 font-semibold text-[#174C3C] dark:text-[#A7BDAA] hover:underline disabled:opacity-50"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${newsLoading ? 'animate-spin' : ''}`} />
            <span>{newsLoading ? 'Refreshing...' : 'Refresh Wire'}</span>
          </button>
        </div>
      </section>

      {/* Top International Headlines Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-editorial text-2xl font-semibold text-[#174C3C] dark:text-[#F7F6F0] flex items-center gap-2">
            <Newspaper className="h-5 w-5 text-[#C5A66A]" />
            Today’s Top International Briefings
          </h2>
          <button
            type="button"
            onClick={() => navigateWithSelection('news')}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#174C3C] dark:text-[#C5A66A] hover:underline"
          >
            All World News <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {leadHeadline && (
            <button
              type="button"
              onClick={() => navigateWithSelection('news', { newsId: leadHeadline.id })}
              className="lg:col-span-7 group text-left rounded-xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] overflow-hidden shadow-xs hover:border-[#C5A66A] transition-colors flex flex-col"
            >
              <EditorialMedia
                imageUrl={leadHeadline.imageUrl}
                plateStyle={leadHeadline.plateStyle}
                alt={leadHeadline.headline}
                className="h-60 sm:h-72 w-full"
                caption={`${leadHeadline.region} • ${leadHeadline.isLive ? 'Live Wire' : 'Curated Brief'}`}
              />
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#C5A66A]">
                    <span>{leadHeadline.category}</span>
                    <span>•</span>
                    <span>{leadHeadline.source}</span>
                  </div>
                  <h3 className="mt-2 font-editorial text-2xl font-semibold leading-snug text-[#174C3C] dark:text-[#F7F6F0] group-hover:underline">
                    {leadHeadline.headline}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#252B29]/75 dark:text-[#ECEBE4]/75 line-clamp-3">
                    {leadHeadline.summary}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#E2DFD5] dark:border-[#22342D] flex items-center justify-between text-xs text-[#252B29]/60 dark:text-[#ECEBE4]/60">
                  <span>{new Date(leadHeadline.publishedAt).toUTCString().slice(0, 22)}</span>
                  <span className="font-semibold text-[#174C3C] dark:text-[#C5A66A]">Read Dossier →</span>
                </div>
              </div>
            </button>
          )}

          <div className="lg:col-span-5 space-y-3">
            {topHeadlines.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateWithSelection('news', { newsId: item.id })}
                className="w-full text-left rounded-xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] p-4 hover:border-[#C5A66A] transition-colors"
              >
                <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#C5A66A]">
                  <span>{item.region} • {item.category}</span>
                  <span className="text-[#252B29]/55 dark:text-[#ECEBE4]/55">
                    {item.isLive ? 'LIVE' : 'BRIEF'}
                  </span>
                </div>
                <h4 className="mt-1 font-editorial text-base font-semibold leading-snug text-[#174C3C] dark:text-[#F7F6F0] line-clamp-2">
                  {item.headline}
                </h4>
                <p className="mt-1 text-xs text-[#252B29]/70 dark:text-[#ECEBE4]/70 line-clamp-2">
                  {item.summary}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive 3D Geopolitical Globe + Selected Theatre */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-editorial text-2xl font-semibold text-[#174C3C] dark:text-[#F7F6F0] flex items-center gap-2">
            <Globe className="h-5 w-5 text-[#C5A66A]" />
            Major Geopolitical Developments (Interactive 3D Globe)
          </h2>
          <button
            type="button"
            onClick={() => navigateWithSelection('geopolitics')}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#174C3C] dark:text-[#C5A66A] hover:underline"
          >
            All 18 Explainers <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7">
            <Globe3D
              markers={globeMarkers}
              selectedMarkerId={selectedGlobeId}
              onSelectMarker={(m) => setSelectedGlobeId(m.id)}
              heightClass="h-[380px] sm:h-[430px]"
              caption="Drag to orbit • Click any gold/emerald beacon to inspect strategic theater"
            />
          </div>

          <div className="lg:col-span-5 rounded-xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] p-6 space-y-4">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#C5A66A]">
              Selected Geopolitical Focus • {selectedExplainer.region}
            </div>
            <h3 className="font-editorial text-xl font-semibold text-[#174C3C] dark:text-[#F7F6F0]">
              {selectedExplainer.title}
            </h3>
            <p className="text-sm text-[#252B29]/80 dark:text-[#ECEBE4]/80 leading-relaxed">
              {selectedExplainer.summary}
            </p>
            <div className="rounded-lg bg-[#F7F6F0] dark:bg-[#192923] p-3.5 border border-[#E2DFD5] dark:border-[#22342D] text-xs space-y-1">
              <div className="font-semibold text-[#174C3C] dark:text-[#C5A66A]">
                {selectedExplainer.currentSituation.datedLabel}
              </div>
              <p className="text-[#252B29]/80 dark:text-[#ECEBE4]/80">
                {selectedExplainer.currentSituation.summary}
              </p>
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={() => navigateWithSelection('geopolitics', { geoId: selectedExplainer.id })}
                className="rounded-lg bg-[#174C3C] px-4 py-2 text-xs font-semibold text-[#F7F6F0] hover:bg-[#123c2f]"
              >
                Open Full 9-Section Dossier
              </button>
              <button
                type="button"
                onClick={() => navigateWithSelection('ai')}
                className="rounded-lg border border-[#E2DFD5] dark:border-[#22342D] px-4 py-2 text-xs font-semibold hover:border-[#C5A66A]"
              >
                Analyze in INSIGHT AI
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Country of the Day + Historical Event of the Day */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#C5A66A] flex items-center gap-1.5">
                <Compass className="h-3.5 w-3.5" /> Country of the Day
              </span>
              <span className="text-xs text-[#252B29]/60 dark:text-[#ECEBE4]/60">{countryOfDay.region}</span>
            </div>
            <div className="flex items-center gap-3.5">
              <CountryFlagEmblem
                colors={countryOfDay.flagSvgColors}
                isoCode={countryOfDay.isoCode}
                name={countryOfDay.name}
                size="lg"
              />
              <div>
                <h3 className="font-editorial text-2xl font-semibold text-[#174C3C] dark:text-[#F7F6F0]">
                  {countryOfDay.name}
                </h3>
                <div className="text-xs text-[#252B29]/70 dark:text-[#ECEBE4]/70">
                  Capital: {countryOfDay.capital} • {countryOfDay.governmentSystem}
                </div>
              </div>
            </div>
            <p className="text-sm text-[#252B29]/80 dark:text-[#ECEBE4]/80">
              {countryOfDay.geographicalImportance}
            </p>
            <div className="grid grid-cols-2 gap-3 pt-1 text-xs">
              <div className="rounded-lg bg-[#F7F6F0] dark:bg-[#192923] p-3">
                <div className="text-[#252B29]/60 dark:text-[#ECEBE4]/60">Population</div>
                <div className="font-semibold tabular-nums mt-0.5">{countryOfDay.population}</div>
              </div>
              <div className="rounded-lg bg-[#F7F6F0] dark:bg-[#192923] p-3">
                <div className="text-[#252B29]/60 dark:text-[#ECEBE4]/60">Economy</div>
                <div className="font-semibold tabular-nums mt-0.5">${countryOfDay.gdpTrillions}T Nominal</div>
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => navigateWithSelection('countries', { countryId: countryOfDay.id })}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#174C3C] dark:text-[#C5A66A] hover:underline"
          >
            Inspect Full Country Intelligence <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="rounded-xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#C5A66A] flex items-center gap-1.5">
                <History className="h-3.5 w-3.5" /> Featured Historical Event
              </span>
              <span className="text-xs font-mono-tabular text-[#252B29]/60 dark:text-[#ECEBE4]/60">
                {historyOfDay.periodLabel}
              </span>
            </div>
            <h3 className="font-editorial text-2xl font-semibold text-[#174C3C] dark:text-[#F7F6F0]">
              {historyOfDay.title}
            </h3>
            <p className="text-sm text-[#252B29]/80 dark:text-[#ECEBE4]/80 leading-relaxed">
              {historyOfDay.summary}
            </p>
            <div className="rounded-lg bg-[#F7F6F0] dark:bg-[#192923] p-3.5 text-xs">
              <span className="font-semibold text-[#174C3C] dark:text-[#C5A66A]">Why It Shapes Today: </span>
              {historyOfDay.presentConnection}
            </div>
          </div>
          <button
            type="button"
            onClick={() => navigateWithSelection('history', { historyId: historyOfDay.id })}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#174C3C] dark:text-[#C5A66A] hover:underline"
          >
            Explore Era & Timeline <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </section>

      {/* Global Events Timeline + Trending & Economic Developments */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-editorial text-xl font-semibold text-[#174C3C] dark:text-[#F7F6F0]">
              Global Arc Timeline
            </h3>
            <button
              type="button"
              onClick={() => navigateWithSelection('history')}
              className="text-xs font-semibold text-[#174C3C] dark:text-[#C5A66A] hover:underline"
            >
              Full Chronology →
            </button>
          </div>
          <div className="divide-y divide-[#E2DFD5] dark:divide-[#22342D]">
            {globalTimelinePreview.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateWithSelection('history', { historyId: item.id })}
                className="w-full py-3 flex items-center justify-between gap-4 text-left hover:text-[#174C3C] dark:hover:text-[#C5A66A] transition-colors"
              >
                <span className="font-mono-tabular text-xs font-semibold text-[#C5A66A] w-28 shrink-0">
                  {item.period}
                </span>
                <span className="flex-1 text-sm font-medium">{item.title}</span>
                <ArrowRight className="h-3.5 w-3.5 opacity-50 shrink-0" />
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] p-6 space-y-4">
          <h3 className="font-editorial text-xl font-semibold text-[#174C3C] dark:text-[#F7F6F0] flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-[#C5A66A]" />
            Trending International & Economic Themes
          </h3>
          <div className="flex flex-wrap gap-2">
            {trendingTopics.map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => setIsSearchOpen(true)}
                className="rounded-lg border border-[#E2DFD5] dark:border-[#22342D] bg-[#F7F6F0] dark:bg-[#192923] px-3 py-1.5 text-xs font-medium hover:border-[#174C3C] dark:hover:border-[#C5A66A] transition-colors"
              >
                {topic}
              </button>
            ))}
          </div>
          <div className="pt-2 border-t border-[#E2DFD5] dark:border-[#22342D] space-y-2.5">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#C5A66A] flex items-center gap-1.5">
              <Landmark className="h-3.5 w-3.5" /> Economic Snapshot
            </div>
            {ECONOMY_TOPICS.slice(0, 2).map((ec) => (
              <button
                key={ec.id}
                type="button"
                onClick={() => navigateWithSelection('economy')}
                className="block w-full text-left rounded-lg border border-[#E2DFD5] dark:border-[#22342D] p-3 hover:border-[#C5A66A] transition-colors"
              >
                <div className="text-xs font-semibold text-[#174C3C] dark:text-[#F7F6F0]">{ec.title}</div>
                <div className="text-[11px] text-[#252B29]/70 dark:text-[#ECEBE4]/70 mt-0.5 line-clamp-1">
                  {ec.currentEstimate}
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Recently Published Think Tank Analysis */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-editorial text-2xl font-semibold text-[#174C3C] dark:text-[#F7F6F0] flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-[#C5A66A]" />
            Recently Published Think Tank Analysis
          </h2>
          <button
            type="button"
            onClick={() => navigateWithSelection('thinktank')}
            className="text-xs font-semibold text-[#174C3C] dark:text-[#C5A66A] hover:underline"
          >
            All 10 Essays →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recentEssays.map((essay) => (
            <button
              key={essay.id}
              type="button"
              onClick={() => navigateWithSelection('thinktank', { essayId: essay.id })}
              className="text-left rounded-xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] p-5 hover:border-[#C5A66A] transition-colors flex flex-col justify-between space-y-3"
            >
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#C5A66A]">
                  {essay.theme} • {essay.readTime}
                </div>
                <h3 className="mt-1.5 font-editorial text-lg font-semibold leading-snug text-[#174C3C] dark:text-[#F7F6F0]">
                  {essay.title}
                </h3>
                <p className="mt-2 text-xs text-[#252B29]/75 dark:text-[#ECEBE4]/75 line-clamp-3">
                  {essay.deck}
                </p>
              </div>
              <div className="text-xs font-semibold text-[#174C3C] dark:text-[#A7BDAA]">
                Read Long-Form Analysis →
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};

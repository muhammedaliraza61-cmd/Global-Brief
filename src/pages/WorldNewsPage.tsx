import React, { useEffect, useMemo, useState } from 'react';
import { Calendar, ExternalLink, Filter, Newspaper, RefreshCw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { NEWS_CATEGORIES } from '../data/newsData';
import { EditorialMedia } from '../components/EditorialMedia';
import { SaveToLibraryButton } from '../components/SaveToLibraryButton';

export const WorldNewsPage: React.FC = () => {
  const {
    allNews,
    liveAvailable,
    newsLoading,
    newsFetchedAt,
    refreshLiveNews,
    selections,
    clearSelections,
    recordReadingProgress,
  } = useApp();

  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [regionFilter, setRegionFilter] = useState<string>('All');
  const [dateFilter, setDateFilter] = useState<'all' | '7d' | '30d'>('all');
  const [countrySearch, setCountrySearch] = useState('');
  const [activeId, setActiveId] = useState<string>(allNews[0]?.id || '');

  useEffect(() => {
    if (selections.newsId) {
      setActiveId(selections.newsId);
      clearSelections();
    }
  }, [selections.newsId, clearSelections]);

  const regions = useMemo(
    () => ['All', ...Array.from(new Set(allNews.map((n) => n.region)))],
    [allNews]
  );

  const filtered = useMemo(() => {
    const now = Date.now();
    return allNews.filter((item) => {
      if (categoryFilter !== 'All' && item.category !== categoryFilter) return false;
      if (regionFilter !== 'All' && item.region !== regionFilter) return false;
      if (
        countrySearch.trim() &&
        !item.country.toLowerCase().includes(countrySearch.trim().toLowerCase()) &&
        !item.headline.toLowerCase().includes(countrySearch.trim().toLowerCase())
      ) {
        return false;
      }
      if (dateFilter !== 'all') {
        const ageDays = (now - Date.parse(item.publishedAt)) / (1000 * 60 * 60 * 24);
        if (dateFilter === '7d' && ageDays > 7) return false;
        if (dateFilter === '30d' && ageDays > 30) return false;
      }
      return true;
    });
  }, [allNews, categoryFilter, regionFilter, countrySearch, dateFilter]);

  const activeArticle = useMemo(
    () => allNews.find((a) => a.id === activeId) || filtered[0] || allNews[0],
    [allNews, activeId, filtered]
  );

  useEffect(() => {
    if (activeArticle) {
      void recordReadingProgress({
        itemId: activeArticle.id,
        itemType: 'news',
        title: activeArticle.headline,
        category: activeArticle.category,
        progressPct: 100,
      });
    }
  }, [activeArticle?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="space-y-6 animate-editorial">
      {/* Header & Feed Honesty Banner */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E2DFD5] dark:border-[#22342D] pb-5">
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C5A66A]">
            International Reporting & Context
          </div>
          <h1 className="mt-1 font-editorial text-3xl font-semibold text-[#174C3C] dark:text-[#F7F6F0]">
            World News & Global Briefings
          </h1>
          <p className="mt-1 text-sm text-[#252B29]/75 dark:text-[#ECEBE4]/75">
            {liveAvailable
              ? `Connected to live verified RSS feeds (BBC World, Al Jazeera, UN News). Last checked: ${newsFetchedAt ? new Date(newsFetchedAt).toLocaleTimeString() : 'recently'}.`
              : 'Displaying curated educational briefs with accurate reference dates alongside live-wire sync when available.'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => void refreshLiveNews()}
          disabled={newsLoading}
          className="inline-flex items-center gap-2 rounded-lg bg-[#174C3C] px-4 py-2 text-xs font-semibold text-[#F7F6F0] hover:bg-[#123c2f] disabled:opacity-50 shrink-0"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${newsLoading ? 'animate-spin' : ''}`} />
          <span>{newsLoading ? 'Fetching RSS...' : 'Refresh Live News'}</span>
        </button>
      </div>

      {/* Filters */}
      <div className="rounded-xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] p-4 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="flex items-center gap-2 rounded-lg border border-[#E2DFD5] dark:border-[#22342D] px-3 py-2 text-xs">
            <Filter className="h-3.5 w-3.5 text-[#174C3C] dark:text-[#C5A66A]" />
            <input
              type="text"
              value={countrySearch}
              onChange={(e) => setCountrySearch(e.target.value)}
              placeholder="Filter by country or keyword..."
              className="w-full bg-transparent outline-none"
            />
          </div>

          <select
            value={regionFilter}
            onChange={(e) => setRegionFilter(e.target.value)}
            className="rounded-lg border border-[#E2DFD5] dark:border-[#22342D] bg-transparent px-3 py-2 text-xs font-medium outline-none"
          >
            {regions.map((r) => (
              <option key={r} value={r} className="bg-white dark:bg-[#131F1B]">
                Region: {r}
              </option>
            ))}
          </select>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="rounded-lg border border-[#E2DFD5] dark:border-[#22342D] bg-transparent px-3 py-2 text-xs font-medium outline-none"
          >
            <option value="All" className="bg-white dark:bg-[#131F1B]">Category: All (16)</option>
            {NEWS_CATEGORIES.map((c) => (
              <option key={c} value={c} className="bg-white dark:bg-[#131F1B]">
                {c}
              </option>
            ))}
          </select>

          <div className="flex items-center gap-2 rounded-lg border border-[#E2DFD5] dark:border-[#22342D] px-3 py-2 text-xs">
            <Calendar className="h-3.5 w-3.5 text-[#174C3C] dark:text-[#C5A66A]" />
            <select
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value as 'all' | '7d' | '30d')}
              className="w-full bg-transparent font-medium outline-none"
            >
              <option value="all" className="bg-white dark:bg-[#131F1B]">Date: All Available</option>
              <option value="7d" className="bg-white dark:bg-[#131F1B]">Past 7 Days (Live)</option>
              <option value="30d" className="bg-white dark:bg-[#131F1B]">Past 30 Days</option>
            </select>
          </div>
        </div>
      </div>

      {/* Master-Detail Editorial Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 space-y-3 max-h-[820px] overflow-y-auto pr-1">
          {filtered.length === 0 ? (
            <div className="rounded-xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] p-6 text-sm text-center">
              No news items match those filters. Try clearing the date or country filter.
            </div>
          ) : (
            filtered.map((item) => {
              const selected = activeArticle?.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={`w-full text-left rounded-xl border p-4 transition-colors ${
                    selected
                      ? 'border-[#174C3C] bg-[#174C3C]/[0.04] dark:border-[#C5A66A] dark:bg-[#C5A66A]/[0.08]'
                      : 'border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] hover:border-[#C5A66A]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#C5A66A]">
                    <span>{item.category} • {item.region}</span>
                    <span>{item.isLive ? 'LIVE WIRE' : 'CURATED BRIEF'}</span>
                  </div>
                  <h3 className="mt-1 font-editorial text-base font-semibold leading-snug text-[#174C3C] dark:text-[#F7F6F0]">
                    {item.headline}
                  </h3>
                  <div className="mt-2 flex items-center justify-between text-[11px] text-[#252B29]/60 dark:text-[#ECEBE4]/60">
                    <span>{item.source}</span>
                    <span>{new Date(item.publishedAt).toLocaleDateString()}</span>
                  </div>
                </button>
              );
            })
          )}
        </div>

        {activeArticle && (
          <article className="lg:col-span-7 rounded-2xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] overflow-hidden shadow-xs">
            <EditorialMedia
              imageUrl={activeArticle.imageUrl}
              plateStyle={activeArticle.plateStyle}
              alt={activeArticle.headline}
              className="h-64 w-full"
              caption={`${activeArticle.country} • ${activeArticle.region}`}
            />

            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#C5A66A]">
                  {activeArticle.category} • {activeArticle.isLive ? 'Verified Live Dispatch' : 'Curated Background Brief'}
                </div>
                <SaveToLibraryButton
                  itemId={activeArticle.id}
                  itemType="news"
                  title={activeArticle.headline}
                  category={activeArticle.category}
                  region={activeArticle.region}
                  progressPct={100}
                />
              </div>

              <div>
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold leading-tight text-[#174C3C] dark:text-[#F7F6F0]">
                  {activeArticle.headline}
                </h2>
                <div className="mt-2 text-xs text-[#252B29]/65 dark:text-[#ECEBE4]/65 flex flex-wrap gap-x-4 gap-y-1">
                  <span>Source: <strong className="text-[#252B29] dark:text-[#F7F6F0]">{activeArticle.source}</strong></span>
                  <span>Published: {new Date(activeArticle.publishedAt).toUTCString()}</span>
                  <span>Location: {activeArticle.country}</span>
                </div>
              </div>

              <p className="text-base leading-relaxed text-[#252B29]/90 dark:text-[#ECEBE4]/90 border-l-2 border-[#C5A66A] pl-4">
                {activeArticle.summary}
              </p>

              <div className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-widest text-[#174C3C] dark:text-[#A7BDAA]">
                  Key Developments
                </h3>
                <ul className="space-y-2 text-sm text-[#252B29]/85 dark:text-[#ECEBE4]/85 list-disc pl-5">
                  {activeArticle.keyDevelopments.map((kp, i) => (
                    <li key={i}>{kp}</li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl bg-[#F7F6F0] dark:bg-[#182621] p-4 border border-[#E2DFD5] dark:border-[#22342D]">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#174C3C] dark:text-[#C5A66A]">
                    Background Context
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#252B29]/80 dark:text-[#ECEBE4]/80">
                    {activeArticle.backgroundContext}
                  </p>
                </div>
                <div className="rounded-xl bg-[#F7F6F0] dark:bg-[#182621] p-4 border border-[#E2DFD5] dark:border-[#22342D]">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#174C3C] dark:text-[#C5A66A]">
                    Why It Matters Internationally
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#252B29]/80 dark:text-[#ECEBE4]/80">
                    {activeArticle.whyItMatters}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E2DFD5] dark:border-[#22342D] flex flex-wrap items-center justify-between gap-3">
                <a
                  href={activeArticle.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#174C3C] dark:border-[#C5A66A] px-3.5 py-2 text-xs font-semibold text-[#174C3C] dark:text-[#C5A66A] hover:bg-[#174C3C]/5"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Original Reference / Source Dispatch</span>
                </a>

                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <Newspaper className="h-3.5 w-3.5 text-[#C5A66A]" />
                  {activeArticle.relatedIds.map((rid) => {
                    const rel = allNews.find((x) => x.id === rid);
                    if (!rel) return null;
                    return (
                      <button
                        key={rid}
                        type="button"
                        onClick={() => setActiveId(rel.id)}
                        className="underline text-[#174C3C] dark:text-[#A7BDAA] max-w-44 truncate"
                      >
                        {rel.headline}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </article>
        )}
      </div>
    </div>
  );
};

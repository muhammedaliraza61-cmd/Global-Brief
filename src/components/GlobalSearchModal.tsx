import React, { useMemo, useState } from 'react';
import { BookOpen, Compass, Globe, History, Landmark, Newspaper, Search, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { COUNTRY_PROFILES } from '../data/countriesData';
import { ECONOMY_TOPICS, THINK_TANK_ESSAYS } from '../data/economyAndThinkTankData';
import { GEOPOLITICS_EXPLAINERS } from '../data/geopoliticsData';
import { HISTORY_TOPICS } from '../data/historyData';
import { PageId } from '../types';

interface SearchEntry {
  id: string;
  title: string;
  subtitle: string;
  group: 'Countries' | 'Geopolitics & Organizations' | 'History & Figures' | 'Global Economy' | 'Think Tank' | 'News';
  page: PageId;
  targetKey?: 'newsId' | 'geoId' | 'historyId' | 'countryId' | 'essayId';
}

export const GlobalSearchModal: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen, allNews, navigateWithSelection } = useApp();
  const [queryText, setQueryText] = useState('');

  const catalog = useMemo<SearchEntry[]>(() => {
    const entries: SearchEntry[] = [];
    COUNTRY_PROFILES.forEach((c) =>
      entries.push({
        id: c.id,
        title: `${c.name} (${c.capital})`,
        subtitle: `${c.region} • ${c.governmentSystem} • ${c.alliances.join(', ')}`,
        group: 'Countries',
        page: 'countries',
        targetKey: 'countryId',
      })
    );
    GEOPOLITICS_EXPLAINERS.forEach((g) =>
      entries.push({
        id: g.id,
        title: g.title,
        subtitle: `${g.region} • ${g.stakeholders.map((s) => s.name).join(', ')}`,
        group: 'Geopolitics & Organizations',
        page: 'geopolitics',
        targetKey: 'geoId',
      })
    );
    HISTORY_TOPICS.forEach((h) =>
      entries.push({
        id: h.id,
        title: `${h.title} (${h.periodLabel})`,
        subtitle: `${h.era} • ${h.keyFigures.map((k) => k.name).join(', ')}`,
        group: 'History & Figures',
        page: 'history',
        targetKey: 'historyId',
      })
    );
    ECONOMY_TOPICS.forEach((e) =>
      entries.push({
        id: e.id,
        title: e.title,
        subtitle: `${e.group} • ${e.summary}`,
        group: 'Global Economy',
        page: 'economy',
      })
    );
    THINK_TANK_ESSAYS.forEach((t) =>
      entries.push({
        id: t.id,
        title: t.title,
        subtitle: `${t.theme} • ${t.readTime}`,
        group: 'Think Tank',
        page: 'thinktank',
        targetKey: 'essayId',
      })
    );
    allNews.forEach((n) =>
      entries.push({
        id: n.id,
        title: n.headline,
        subtitle: `${n.source} • ${n.region} • ${n.category}`,
        group: 'News',
        page: 'news',
        targetKey: 'newsId',
      })
    );
    return entries;
  }, [allNews]);

  const results = useMemo(() => {
    const q = queryText.trim().toLowerCase();
    if (!q) return catalog.slice(0, 12);
    return catalog
      .filter((item) => item.title.toLowerCase().includes(q) || item.subtitle.toLowerCase().includes(q))
      .slice(0, 24);
  }, [catalog, queryText]);

  if (!isSearchOpen) return null;

  const iconForGroup = (group: SearchEntry['group']) => {
    switch (group) {
      case 'Countries':
        return <Compass className="h-4 w-4 text-[#174C3C] dark:text-[#C5A66A]" />;
      case 'Geopolitics & Organizations':
        return <Globe className="h-4 w-4 text-[#174C3C] dark:text-[#C5A66A]" />;
      case 'History & Figures':
        return <History className="h-4 w-4 text-[#174C3C] dark:text-[#C5A66A]" />;
      case 'Global Economy':
        return <Landmark className="h-4 w-4 text-[#174C3C] dark:text-[#C5A66A]" />;
      case 'Think Tank':
        return <BookOpen className="h-4 w-4 text-[#174C3C] dark:text-[#C5A66A]" />;
      default:
        return <Newspaper className="h-4 w-4 text-[#174C3C] dark:text-[#C5A66A]" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/55 px-4 pt-16 sm:pt-24">
      <div className="w-full max-w-2xl rounded-xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 border-b border-[#E2DFD5] dark:border-[#22342D] px-4 py-3.5">
          <Search className="h-5 w-5 text-[#174C3C] dark:text-[#C5A66A]" />
          <input
            type="text"
            autoFocus
            value={queryText}
            onChange={(e) => setQueryText(e.target.value)}
            placeholder="Explore a country, conflict, historical event, leader, or treaty..."
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-[#252B29]/50 dark:placeholder:text-[#ECEBE4]/50"
          />
          <button
            type="button"
            onClick={() => setIsSearchOpen(false)}
            aria-label="Close search"
            className="rounded-md p-1 hover:bg-[#F7F6F0] dark:hover:bg-[#1D2D27]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto divide-y divide-[#E2DFD5] dark:divide-[#22342D]">
          {results.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#252B29]/70 dark:text-[#ECEBE4]/70">
              No direct match in the local atlas. Try asking{' '}
              <button
                type="button"
                onClick={() => {
                  setIsSearchOpen(false);
                  navigateWithSelection('ai');
                }}
                className="font-semibold text-[#174C3C] dark:text-[#C5A66A] underline"
              >
                INSIGHT AI
              </button>{' '}
              for a structured briefing.
            </div>
          ) : (
            results.map((entry) => (
              <button
                key={`${entry.group}-${entry.id}`}
                type="button"
                onClick={() => {
                  setIsSearchOpen(false);
                  navigateWithSelection(
                    entry.page,
                    entry.targetKey ? { [entry.targetKey]: entry.id } : undefined
                  );
                }}
                className="w-full flex items-start gap-3 px-4 py-3 text-left hover:bg-[#F7F6F0] dark:hover:bg-[#192923] transition-colors"
              >
                <div className="mt-0.5 shrink-0">{iconForGroup(entry.group)}</div>
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#C5A66A]">
                    {entry.group}
                  </div>
                  <div className="text-sm font-semibold truncate">{entry.title}</div>
                  <div className="text-xs text-[#252B29]/70 dark:text-[#ECEBE4]/70 truncate">{entry.subtitle}</div>
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

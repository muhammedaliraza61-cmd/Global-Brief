import React, { useEffect, useMemo, useState } from 'react';
import { Compass, History, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { HISTORY_TOPICS } from '../data/historyData';
import { HistoryEra } from '../types';
import { EditorialMedia } from '../components/EditorialMedia';
import { SaveToLibraryButton } from '../components/SaveToLibraryButton';

const ERAS: ('All' | HistoryEra)[] = [
  'All',
  'Ancient History',
  'Medieval History',
  'Modern History',
  'Contemporary History',
];

export const WorldHistoryPage: React.FC = () => {
  const { selections, clearSelections, recordReadingProgress } = useApp();
  const [selectedEra, setSelectedEra] = useState<'All' | HistoryEra>('All');
  const [selectedId, setSelectedId] = useState<string>(HISTORY_TOPICS[0].id);

  useEffect(() => {
    if (selections.historyId) {
      const target = HISTORY_TOPICS.find((h) => h.id === selections.historyId);
      if (target) {
        setSelectedEra(target.era);
        setSelectedId(target.id);
      }
      clearSelections();
    }
  }, [selections.historyId, clearSelections]);

  const filtered = useMemo(() => {
    const list =
      selectedEra === 'All'
        ? HISTORY_TOPICS
        : HISTORY_TOPICS.filter((h) => h.era === selectedEra);
    return [...list].sort((a, b) => a.startYear - b.startYear);
  }, [selectedEra]);

  const active = useMemo(
    () => HISTORY_TOPICS.find((h) => h.id === selectedId) || filtered[0] || HISTORY_TOPICS[0],
    [selectedId, filtered]
  );

  useEffect(() => {
    void recordReadingProgress({
      itemId: active.id,
      itemType: 'history',
      title: active.title,
      category: active.era,
      progressPct: 100,
    });
  }, [active.id]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="space-y-8 animate-editorial">
      <div className="border-b border-[#E2DFD5] dark:border-[#22342D] pb-5">
        <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C5A66A]">
          Four Historical Eras • 29 Foundational Topics
        </div>
        <h1 className="mt-1 font-editorial text-3xl font-semibold text-[#174C3C] dark:text-[#F7F6F0]">
          World History & Civilizations
        </h1>
        <p className="mt-1 text-sm text-[#252B29]/75 dark:text-[#ECEBE4]/75">
          Trace empires, revolutions, trade routes, and ideological turning points from Sumer and the Indus Valley to the Digital Era.
        </p>

        {/* Era Tabs */}
        <div className="mt-4 flex flex-wrap gap-2">
          {ERAS.map((era) => {
            const count = era === 'All' ? HISTORY_TOPICS.length : HISTORY_TOPICS.filter((h) => h.era === era).length;
            const isSel = selectedEra === era;
            return (
              <button
                key={era}
                type="button"
                onClick={() => {
                  setSelectedEra(era);
                  const first = era === 'All' ? HISTORY_TOPICS[0] : HISTORY_TOPICS.find((h) => h.era === era);
                  if (first) setSelectedId(first.id);
                }}
                className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                  isSel
                    ? 'border-[#174C3C] bg-[#174C3C] text-[#F7F6F0]'
                    : 'border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] hover:border-[#C5A66A]'
                }`}
              >
                {era} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Chronological Timeline Strip */}
      <div className="rounded-xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] p-4">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#C5A66A] mb-3 flex items-center gap-1.5">
          <History className="h-3.5 w-3.5" /> Chronological Timeline Selector
        </div>
        <div className="flex gap-2.5 overflow-x-auto pb-2">
          {filtered.map((item) => {
            const isSel = item.id === active.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`shrink-0 w-48 text-left rounded-lg border p-3 transition-colors ${
                  isSel
                    ? 'border-[#174C3C] bg-[#174C3C] text-[#F7F6F0]'
                    : 'border-[#E2DFD5] dark:border-[#22342D] bg-[#F7F6F0] dark:bg-[#182621] hover:border-[#C5A66A]'
                }`}
              >
                <div className="font-mono-tabular text-[11px] font-semibold text-[#C5A66A]">{item.periodLabel}</div>
                <div className="mt-1 text-xs font-semibold line-clamp-2">{item.title}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Detailed Historical Article */}
      <article className="rounded-2xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] overflow-hidden shadow-xs">
        <EditorialMedia
          imageUrl={active.imageUrl}
          plateStyle="history"
          alt={active.title}
          className="h-56 sm:h-64 w-full"
          caption={`${active.era} • ${active.periodLabel}`}
        />

        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E2DFD5] dark:border-[#22342D] pb-5">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#C5A66A]">
                {active.era} • {active.region} • {active.periodLabel}
              </div>
              <h2 className="mt-1 font-editorial text-2xl sm:text-3xl font-semibold text-[#174C3C] dark:text-[#F7F6F0]">
                {active.title}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#252B29]/80 dark:text-[#ECEBE4]/80">
                {active.summary}
              </p>
            </div>
            <SaveToLibraryButton
              itemId={active.id}
              itemType="history"
              title={active.title}
              category={active.era}
              region={active.region}
              progressPct={100}
            />
          </div>

          <div className="space-y-3 text-sm leading-relaxed text-[#252B29]/85 dark:text-[#ECEBE4]/85">
            {active.explanation.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Milestone Timeline */}
            <div className="rounded-xl bg-[#F7F6F0] dark:bg-[#182621] p-5 border border-[#E2DFD5] dark:border-[#22342D] space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#174C3C] dark:text-[#C5A66A]">
                Chronological Milestones
              </h3>
              <div className="space-y-2.5">
                {active.timeline.map((m) => (
                  <div key={m.date} className="flex gap-3 text-xs">
                    <span className="font-mono-tabular font-bold text-[#C5A66A] w-24 shrink-0">{m.date}</span>
                    <span className="text-[#252B29]/85 dark:text-[#ECEBE4]/85">{m.milestone}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Figures & Territorial Scope */}
            <div className="space-y-4">
              <div className="rounded-xl bg-[#F7F6F0] dark:bg-[#182621] p-5 border border-[#E2DFD5] dark:border-[#22342D] space-y-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#174C3C] dark:text-[#C5A66A] flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5" /> Key Historical Figures
                </h3>
                {active.keyFigures.map((kf) => (
                  <div key={kf.name} className="text-xs">
                    <strong className="text-[#174C3C] dark:text-[#F7F6F0]">{kf.name}:</strong>{' '}
                    <span className="text-[#252B29]/80 dark:text-[#ECEBE4]/80">{kf.role}</span>
                  </div>
                ))}
              </div>

              <div className="rounded-xl bg-[#F7F6F0] dark:bg-[#182621] p-5 border border-[#E2DFD5] dark:border-[#22342D] space-y-1.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#174C3C] dark:text-[#C5A66A] flex items-center gap-1.5">
                  <Compass className="h-3.5 w-3.5" /> Territorial Scope
                </h3>
                <p className="text-xs text-[#252B29]/80 dark:text-[#ECEBE4]/80">{active.territorialScope}</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-[#E2DFD5] dark:border-[#22342D] p-4 space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#174C3C] dark:text-[#A7BDAA]">
                Primary Causes
              </h3>
              <ul className="list-disc pl-4 text-xs space-y-1 text-[#252B29]/85 dark:text-[#ECEBE4]/85">
                {active.causes.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-[#E2DFD5] dark:border-[#22342D] p-4 space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#174C3C] dark:text-[#A7BDAA]">
                Historical Consequences
              </h3>
              <ul className="list-disc pl-4 text-xs space-y-1 text-[#252B29]/85 dark:text-[#ECEBE4]/85">
                {active.consequences.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-xl border border-[#C5A66A]/50 bg-[#C5A66A]/10 p-4 text-xs">
            <span className="font-bold uppercase tracking-wider text-[#174C3C] dark:text-[#C5A66A]">
              Connection to Today:{' '}
            </span>
            <span className="text-[#252B29]/90 dark:text-[#ECEBE4]/90">{active.presentConnection}</span>
          </div>
        </div>
      </article>
    </div>
  );
};

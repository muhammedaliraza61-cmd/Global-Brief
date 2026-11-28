import React, { useEffect, useMemo, useState } from 'react';
import { BookOpen, Clock, Quote } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { THINK_TANK_ESSAYS } from '../data/economyAndThinkTankData';
import { SaveToLibraryButton } from '../components/SaveToLibraryButton';

export const ThinkTankPage: React.FC = () => {
  const { selections, clearSelections, recordReadingProgress } = useApp();
  const [selectedId, setSelectedId] = useState<string>(THINK_TANK_ESSAYS[0].id);

  useEffect(() => {
    if (selections.essayId) {
      setSelectedId(selections.essayId);
      clearSelections();
    }
  }, [selections.essayId, clearSelections]);

  const active = useMemo(
    () => THINK_TANK_ESSAYS.find((e) => e.id === selectedId) || THINK_TANK_ESSAYS[0],
    [selectedId]
  );

  useEffect(() => {
    void recordReadingProgress({
      itemId: active.id,
      itemType: 'thinktank',
      title: active.title,
      category: active.theme,
      progressPct: 100,
    });
  }, [active.id]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="space-y-8 animate-editorial">
      <div className="border-b border-[#E2DFD5] dark:border-[#22342D] pb-5">
        <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C5A66A]">
          INSIGHT Policy Review • Long-Form Monographs
        </div>
        <h1 className="mt-1 font-editorial text-3xl font-semibold text-[#174C3C] dark:text-[#F7F6F0]">
          Analysis & Think Tank Section
        </h1>
        <p className="mt-1 text-sm text-[#252B29]/75 dark:text-[#ECEBE4]/75">
          10 deep-dive analytical essays on global power transitions, geography, AI governance, climate risk, and soft power.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-4 space-y-2.5">
          {THINK_TANK_ESSAYS.map((essay, i) => {
            const isSel = essay.id === active.id;
            return (
              <button
                key={essay.id}
                type="button"
                onClick={() => setSelectedId(essay.id)}
                className={`w-full text-left rounded-xl border p-4 transition-colors ${
                  isSel
                    ? 'border-[#174C3C] bg-[#174C3C] text-[#F7F6F0]'
                    : 'border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] hover:border-[#C5A66A]'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-[#C5A66A]">
                  <span>No. {String(i + 1).padStart(2, '0')} • {essay.theme}</span>
                  <span>{essay.readTime}</span>
                </div>
                <div className="mt-1 font-editorial text-sm font-semibold leading-snug">{essay.title}</div>
              </button>
            );
          })}
        </div>

        <article className="lg:col-span-8 rounded-2xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] p-6 sm:p-10 space-y-7 shadow-xs">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E2DFD5] dark:border-[#22342D] pb-6">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-wider text-[#C5A66A]">
                <span className="flex items-center gap-1"><BookOpen className="h-3.5 w-3.5" /> {active.publishedLabel}</span>
                <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {active.readTime}</span>
              </div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold leading-tight text-[#174C3C] dark:text-[#F7F6F0]">
                {active.title}
              </h2>
              <p className="text-sm sm:text-base text-[#252B29]/80 dark:text-[#ECEBE4]/80 leading-relaxed">
                {active.deck}
              </p>
              <div className="text-xs text-[#252B29]/60 dark:text-[#ECEBE4]/60">By {active.authorDesk}</div>
            </div>
            <SaveToLibraryButton
              itemId={active.id}
              itemType="thinktank"
              title={active.title}
              category={active.theme}
              region="Global"
              progressPct={100}
            />
          </div>

          <blockquote className="rounded-xl bg-[#F7F6F0] dark:bg-[#182621] border border-[#E2DFD5] dark:border-[#22342D] p-5 flex gap-3">
            <Quote className="h-5 w-5 text-[#C5A66A] shrink-0 mt-0.5" />
            <p className="font-editorial text-lg italic text-[#174C3C] dark:text-[#F7F6F0] leading-snug">
              “{active.pullQuote}”
            </p>
          </blockquote>

          <div className="space-y-6">
            {active.sections.map((sec) => (
              <section key={sec.heading} className="space-y-2">
                <h3 className="font-editorial text-xl font-semibold text-[#174C3C] dark:text-[#A7BDAA]">
                  {sec.heading}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#252B29]/85 dark:text-[#ECEBE4]/85">
                  {sec.body}
                </p>
              </section>
            ))}
          </div>

          {/* Analytical Framework Diagram */}
          <section className="rounded-xl border border-[#E2DFD5] dark:border-[#22342D] bg-[#F7F6F0] dark:bg-[#182621] p-5 space-y-3">
            <div className="text-xs font-bold uppercase tracking-widest text-[#C5A66A]">
              Analytical Framework • {active.diagramTitle}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {active.diagramNodes.map((node) => (
                <div key={node.step} className="rounded-lg bg-white dark:bg-[#131F1B] p-3.5 border border-[#E2DFD5] dark:border-[#22342D]">
                  <div className="text-xs font-bold text-[#174C3C] dark:text-[#F7F6F0]">{node.step}</div>
                  <div className="mt-1 text-xs text-[#252B29]/75 dark:text-[#ECEBE4]/75">{node.detail}</div>
                </div>
              ))}
            </div>
          </section>

          <div className="pt-4 border-t border-[#E2DFD5] dark:border-[#22342D] text-xs text-[#252B29]/65 dark:text-[#ECEBE4]/65">
            <span className="font-semibold uppercase tracking-wider">Further Reading & References: </span>
            {active.references.join(' • ')}
          </div>
        </article>
      </div>
    </div>
  );
};

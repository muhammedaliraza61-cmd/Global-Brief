import React, { useMemo, useState } from 'react';
import { Landmark, TrendingUp } from 'lucide-react';
import { ECONOMY_CHART_SERIES, ECONOMY_TOPICS } from '../data/economyAndThinkTankData';
import { EconomyTopic } from '../types';

export const GlobalEconomyPage: React.FC = () => {
  const [groupFilter, setGroupFilter] = useState<'All' | EconomyTopic['group']>('All');
  const [activeChartId, setActiveChartId] = useState<string>(ECONOMY_CHART_SERIES[0].id);

  const visibleTopics = useMemo(
    () =>
      groupFilter === 'All'
        ? ECONOMY_TOPICS
        : ECONOMY_TOPICS.filter((e) => e.group === groupFilter),
    [groupFilter]
  );

  const activeChart =
    ECONOMY_CHART_SERIES.find((c) => c.id === activeChartId) || ECONOMY_CHART_SERIES[0];
  const maxVal = Math.max(...activeChart.points.map((p) => p.value), 100);

  return (
    <div className="space-y-8 animate-editorial">
      <div className="border-b border-[#E2DFD5] dark:border-[#22342D] pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C5A66A]">
            Macroeconomics • Trade • Multilateral Finance
          </div>
          <h1 className="mt-1 font-editorial text-3xl font-semibold text-[#174C3C] dark:text-[#F7F6F0]">
            Global Economy & Markets
          </h1>
          <p className="mt-1 text-sm text-[#252B29]/75 dark:text-[#ECEBE4]/75">
            14 core explainers clearly distinguishing historical baseline statistics from current reference estimates.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {(['All', 'Macroeconomics', 'Trade & Energy', 'Global Institutions'] as const).map((grp) => (
            <button
              key={grp}
              type="button"
              onClick={() => setGroupFilter(grp)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                groupFilter === grp
                  ? 'border-[#174C3C] bg-[#174C3C] text-[#F7F6F0]'
                  : 'border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] hover:border-[#C5A66A]'
              }`}
            >
              {grp}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive SVG Economic Chart */}
      <section className="rounded-2xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#C5A66A] flex items-center gap-1.5">
              <TrendingUp className="h-3.5 w-3.5" /> Historical Series vs. Reference Estimates (*)
            </div>
            <h2 className="font-editorial text-xl font-semibold text-[#174C3C] dark:text-[#F7F6F0]">
              {activeChart.title}
            </h2>
            <p className="text-xs text-[#252B29]/70 dark:text-[#ECEBE4]/70">{activeChart.subtitle}</p>
          </div>
          <div className="flex gap-2">
            {ECONOMY_CHART_SERIES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setActiveChartId(c.id)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                  c.id === activeChart.id
                    ? 'border-[#174C3C] bg-[#174C3C] text-[#F7F6F0]'
                    : 'border-[#E2DFD5] dark:border-[#22342D]'
                }`}
              >
                {c.id === 'chart-global-trade' ? 'Trade Openness' : 'Public Debt'}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-7 gap-2 sm:gap-4 items-end h-52 pt-4 px-2 border-t border-[#E2DFD5] dark:border-[#22342D]">
          {activeChart.points.map((pt) => {
            const pctHeight = Math.round((pt.value / maxVal) * 100);
            return (
              <div key={pt.label} className="flex flex-col items-center justify-end h-full gap-1.5">
                <span className="font-mono-tabular text-[11px] font-semibold text-[#174C3C] dark:text-[#F7F6F0]">
                  {pt.value}%
                </span>
                <div className="w-full max-w-12 flex-1 flex items-end">
                  <div
                    className={`w-full rounded-t-md transition-all duration-300 ${
                      pt.isEstimate ? 'bg-[#C5A66A]' : 'bg-[#174C3C] dark:bg-[#52B788]'
                    }`}
                    style={{ height: `${Math.max(12, pctHeight)}%` }}
                  />
                </div>
                <span className="font-mono-tabular text-[11px] text-[#252B29]/70 dark:text-[#ECEBE4]/70">
                  {pt.label}
                </span>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap gap-4 text-[11px] text-[#252B29]/70 dark:text-[#ECEBE4]/70">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-[#174C3C] dark:bg-[#52B788]" /> {activeChart.historicalLabel}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-[#C5A66A]" /> {activeChart.currentLabel} (*)
          </span>
        </div>
      </section>

      {/* 14 Economy Explainers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {visibleTopics.map((topic, idx) => (
          <article
            key={topic.id}
            className="rounded-2xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] p-6 space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-[#C5A66A]">
                <span className="flex items-center gap-1.5">
                  <Landmark className="h-3.5 w-3.5" /> {topic.group}
                </span>
                <span className="font-mono-tabular">#{String(idx + 1).padStart(2, '0')}</span>
              </div>
              <h2 className="font-editorial text-xl font-semibold text-[#174C3C] dark:text-[#F7F6F0]">
                {topic.title}
              </h2>
              <p className="text-sm text-[#252B29]/80 dark:text-[#ECEBE4]/80 leading-relaxed">{topic.summary}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                <div className="rounded-lg bg-[#F7F6F0] dark:bg-[#182621] p-3 border border-[#E2DFD5] dark:border-[#22342D]">
                  <div className="font-bold text-[#174C3C] dark:text-[#A7BDAA]">Historical Baseline</div>
                  <div className="mt-0.5 text-[#252B29]/80 dark:text-[#ECEBE4]/80">{topic.historicalStat}</div>
                </div>
                <div className="rounded-lg bg-[#F7F6F0] dark:bg-[#182621] p-3 border border-[#E2DFD5] dark:border-[#22342D]">
                  <div className="font-bold text-[#C5A66A]">Current Estimate</div>
                  <div className="mt-0.5 text-[#252B29]/80 dark:text-[#ECEBE4]/80">{topic.currentEstimate}</div>
                </div>
              </div>

              <div className="space-y-1.5 text-xs text-[#252B29]/85 dark:text-[#ECEBE4]/85">
                {topic.analysis.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-[#E2DFD5] dark:border-[#22342D] grid grid-cols-2 gap-3 text-xs">
              {topic.keyIndicators.map((ind) => (
                <div key={ind.label}>
                  <div className="text-[11px] text-[#252B29]/60 dark:text-[#ECEBE4]/60">{ind.label}</div>
                  <div className="font-mono-tabular font-bold text-[#174C3C] dark:text-[#F7F6F0]">{ind.value}</div>
                  <div className="text-[10px] text-[#252B29]/55 dark:text-[#ECEBE4]/55">{ind.note}</div>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

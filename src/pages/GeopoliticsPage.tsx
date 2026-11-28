import React, { useEffect, useMemo, useState } from 'react';
import { Globe, Layers, Shield, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { GEOPOLITICS_EXPLAINERS } from '../data/geopoliticsData';
import { Globe3D, GlobeMarker } from '../components/Globe3D';
import { SaveToLibraryButton } from '../components/SaveToLibraryButton';

export const GeopoliticsPage: React.FC = () => {
  const { selections, clearSelections, recordReadingProgress } = useApp();
  const [selectedId, setSelectedId] = useState<string>(GEOPOLITICS_EXPLAINERS[0].id);
  const [regionFilter, setRegionFilter] = useState<string>('All');

  useEffect(() => {
    if (selections.geoId) {
      setSelectedId(selections.geoId);
      clearSelections();
    }
  }, [selections.geoId, clearSelections]);

  const regions = useMemo(
    () => ['All', ...Array.from(new Set(GEOPOLITICS_EXPLAINERS.map((g) => g.region)))],
    []
  );

  const visibleExplainers = useMemo(
    () =>
      regionFilter === 'All'
        ? GEOPOLITICS_EXPLAINERS
        : GEOPOLITICS_EXPLAINERS.filter((g) => g.region === regionFilter),
    [regionFilter]
  );

  const active = useMemo(
    () => GEOPOLITICS_EXPLAINERS.find((g) => g.id === selectedId) || GEOPOLITICS_EXPLAINERS[0],
    [selectedId]
  );

  useEffect(() => {
    void recordReadingProgress({
      itemId: active.id,
      itemType: 'geopolitics',
      title: active.title,
      category: active.category,
      progressPct: 100,
    });
  }, [active.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const markers = useMemo<GlobeMarker[]>(
    () =>
      GEOPOLITICS_EXPLAINERS.map((g, idx) => ({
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

  return (
    <div className="space-y-8 animate-editorial">
      <div className="border-b border-[#E2DFD5] dark:border-[#22342D] pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C5A66A]">
            Strategic Dossiers & 3D Spatial Intelligence
          </div>
          <h1 className="mt-1 font-editorial text-3xl font-semibold text-[#174C3C] dark:text-[#F7F6F0]">
            Geopolitics & International Relations
          </h1>
          <p className="mt-1 text-sm text-[#252B29]/75 dark:text-[#ECEBE4]/75">
            18 structured 9-section explainers covering major rivalries, regional theaters, treaties, and multilateral institutions.
          </p>
        </div>

        <select
          value={regionFilter}
          onChange={(e) => setRegionFilter(e.target.value)}
          className="rounded-lg border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] px-3.5 py-2 text-xs font-semibold outline-none"
        >
          {regions.map((r) => (
            <option key={r} value={r}>
              Theater: {r}
            </option>
          ))}
        </select>
      </div>

      {/* 3D Interactive Geopolitical Globe */}
      <Globe3D
        markers={markers}
        selectedMarkerId={active.id}
        onSelectMarker={(m) => setSelectedId(m.id)}
        heightClass="h-[360px] sm:h-[420px]"
        caption="Click any strategic hotspot pin on the 3D globe to open its 9-section geopolitical dossier"
      />

      {/* Directory & 9-Section Explainer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-4 space-y-2 max-h-[880px] overflow-y-auto pr-1">
          {visibleExplainers.map((item, idx) => {
            const isSel = item.id === active.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`w-full text-left rounded-xl border p-3.5 transition-colors ${
                  isSel
                    ? 'border-[#174C3C] bg-[#174C3C] text-[#F7F6F0]'
                    : 'border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] hover:border-[#C5A66A]'
                }`}
              >
                <div className={`text-[10px] font-semibold uppercase tracking-wider ${isSel ? 'text-[#C5A66A]' : 'text-[#C5A66A]'}`}>
                  Dossier {String(idx + 1).padStart(2, '0')} • {item.region}
                </div>
                <div className="mt-0.5 font-editorial text-sm font-semibold">{item.title}</div>
              </button>
            );
          })}
        </div>

        <article className="lg:col-span-8 rounded-2xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E2DFD5] dark:border-[#22342D] pb-5">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#C5A66A]">
                {active.region} • {active.category} • {active.readTime}
              </div>
              <h2 className="mt-1 font-editorial text-2xl sm:text-3xl font-semibold text-[#174C3C] dark:text-[#F7F6F0]">
                {active.title}
              </h2>
              <p className="mt-2 text-sm text-[#252B29]/80 dark:text-[#ECEBE4]/80">{active.summary}</p>
            </div>
            <SaveToLibraryButton
              itemId={active.id}
              itemType="geopolitics"
              title={active.title}
              category={active.category}
              region={active.region}
              progressPct={100}
            />
          </div>

          {/* 1. Historical Background */}
          <section className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#174C3C] dark:text-[#A7BDAA]">
              1. Historical Background
            </h3>
            <p className="text-sm leading-relaxed text-[#252B29]/85 dark:text-[#ECEBE4]/85">
              {active.historicalBackground}
            </p>
          </section>

          {/* 2. Major Countries / Stakeholders Involved */}
          <section className="space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#174C3C] dark:text-[#A7BDAA] flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5 text-[#C5A66A]" /> 2. Major Stakeholders Involved
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {active.stakeholders.map((s) => (
                <div key={s.name} className="rounded-xl bg-[#F7F6F0] dark:bg-[#182621] p-3.5 border border-[#E2DFD5] dark:border-[#22342D]">
                  <div className="text-xs font-bold text-[#174C3C] dark:text-[#F7F6F0]">{s.name}</div>
                  <div className="mt-1 text-xs text-[#252B29]/75 dark:text-[#ECEBE4]/75">{s.role}</div>
                </div>
              ))}
            </div>
          </section>

          {/* 3. Timeline of Key Events */}
          <section className="space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#174C3C] dark:text-[#A7BDAA]">
              3. Timeline of Key Events
            </h3>
            <div className="space-y-2">
              {active.timeline.map((t) => (
                <div key={t.year} className="flex gap-4 text-sm border-b border-[#E2DFD5]/60 dark:border-[#22342D] pb-2">
                  <span className="font-mono-tabular text-xs font-bold text-[#C5A66A] w-28 shrink-0">{t.year}</span>
                  <span className="text-[#252B29]/85 dark:text-[#ECEBE4]/85">{t.event}</span>
                </div>
              ))}
            </div>
          </section>

          {/* 4. Political & Economic Interests + 5. Strategic Importance */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <section className="rounded-xl bg-[#F7F6F0] dark:bg-[#182621] p-4 border border-[#E2DFD5] dark:border-[#22342D] space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#174C3C] dark:text-[#C5A66A] flex items-center gap-1.5">
                <Layers className="h-3.5 w-3.5" /> 4. Political & Economic Interests
              </h3>
              <ul className="list-disc pl-4 space-y-1.5 text-xs text-[#252B29]/80 dark:text-[#ECEBE4]/80">
                {active.politicalEconomicInterests.map((pt, i) => (
                  <li key={i}>{pt}</li>
                ))}
              </ul>
            </section>

            <section className="rounded-xl bg-[#F7F6F0] dark:bg-[#182621] p-4 border border-[#E2DFD5] dark:border-[#22342D] space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#174C3C] dark:text-[#C5A66A] flex items-center gap-1.5">
                <Shield className="h-3.5 w-3.5" /> 5. Strategic Importance
              </h3>
              <p className="text-xs leading-relaxed text-[#252B29]/80 dark:text-[#ECEBE4]/80">
                {active.strategicImportance}
              </p>
            </section>
          </div>

          {/* 6. International Reactions & 7. Current Situation */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <section className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#174C3C] dark:text-[#A7BDAA]">
                6. International Reactions
              </h3>
              <ul className="list-disc pl-4 space-y-1.5 text-xs text-[#252B29]/85 dark:text-[#ECEBE4]/85">
                {active.internationalReactions.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </section>

            <section className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#174C3C] dark:text-[#A7BDAA]">
                7. Current Situation ({active.currentSituation.datedLabel})
              </h3>
              <p className="text-xs leading-relaxed text-[#252B29]/85 dark:text-[#ECEBE4]/85">
                {active.currentSituation.summary}
              </p>
            </section>
          </div>

          {/* 8. Possible Future Scenarios (Explicitly labeled as Analysis, Not Fact) */}
          <section className="rounded-xl border border-[#C5A66A]/50 bg-[#C5A66A]/10 p-4 space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#174C3C] dark:text-[#C5A66A] flex items-center gap-1.5">
              <Globe className="h-3.5 w-3.5" /> 8. Possible Future Developments (Analytical Scenarios — Not Prediction/Fact)
            </h3>
            <ul className="space-y-1.5 text-xs text-[#252B29]/90 dark:text-[#ECEBE4]/90">
              {active.possibleFutures.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>
          </section>

          {/* 9. References */}
          <section className="pt-3 border-t border-[#E2DFD5] dark:border-[#22342D]">
            <h3 className="text-[11px] font-bold uppercase tracking-widest text-[#252B29]/60 dark:text-[#ECEBE4]/60">
              9. Key Treaties & Reference Sources
            </h3>
            <div className="mt-1.5 text-xs text-[#252B29]/75 dark:text-[#ECEBE4]/75">
              {active.references.join(' • ')}
            </div>
          </section>
        </article>
      </div>
    </div>
  );
};

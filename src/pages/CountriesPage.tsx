import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeftRight, Compass, Globe, Landmark, Shield, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { COUNTRY_PROFILES } from '../data/countriesData';
import { CountryFlagEmblem } from '../components/EditorialMedia';
import { Globe3D, GlobeMarker } from '../components/Globe3D';
import { SaveToLibraryButton } from '../components/SaveToLibraryButton';

export const CountriesPage: React.FC = () => {
  const { selections, clearSelections, recordReadingProgress } = useApp();
  const [selectedId, setSelectedId] = useState<string>(COUNTRY_PROFILES[0].id);
  const [compareId, setCompareId] = useState<string>(COUNTRY_PROFILES[1].id);
  const [compareMode, setCompareMode] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [regionFilter, setRegionFilter] = useState('All');

  useEffect(() => {
    if (selections.countryId) {
      setSelectedId(selections.countryId);
      clearSelections();
    }
  }, [selections.countryId, clearSelections]);

  const regions = useMemo(
    () => ['All', ...Array.from(new Set(COUNTRY_PROFILES.map((c) => c.region)))],
    []
  );

  const filtered = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return COUNTRY_PROFILES.filter((c) => {
      if (regionFilter !== 'All' && c.region !== regionFilter) return false;
      if (q && !c.name.toLowerCase().includes(q) && !c.capital.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [searchTerm, regionFilter]);

  const active = useMemo(
    () => COUNTRY_PROFILES.find((c) => c.id === selectedId) || COUNTRY_PROFILES[0],
    [selectedId]
  );

  const compareTarget = useMemo(
    () => COUNTRY_PROFILES.find((c) => c.id === compareId) || COUNTRY_PROFILES[1],
    [compareId]
  );

  useEffect(() => {
    void recordReadingProgress({
      itemId: active.id,
      itemType: 'country',
      title: `${active.name} Intelligence Dossier`,
      category: active.region,
      progressPct: 100,
    });
  }, [active.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const markers = useMemo<GlobeMarker[]>(
    () =>
      COUNTRY_PROFILES.map((c, idx) => ({
        id: c.id,
        label: `${c.name} (${c.capital})`,
        region: c.region,
        category: c.governmentSystem,
        lat: c.lat,
        lng: c.lng,
        tone: idx % 2 === 0 ? 'emerald' : 'gold',
      })),
    []
  );

  return (
    <div className="space-y-8 animate-editorial">
      <div className="border-b border-[#E2DFD5] dark:border-[#22342D] pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C5A66A]">
            Global Atlas & Country Intelligence
          </div>
          <h1 className="mt-1 font-editorial text-3xl font-semibold text-[#174C3C] dark:text-[#F7F6F0]">
            Countries of the World
          </h1>
          <p className="mt-1 text-sm text-[#252B29]/75 dark:text-[#ECEBE4]/75">
            Comprehensive country profiles, dated demographic & economic metrics, foreign policy orientation, and side-by-side comparison.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setCompareMode((v) => !v)}
          className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold transition-colors shrink-0 ${
            compareMode
              ? 'border-[#174C3C] bg-[#174C3C] text-[#F7F6F0]'
              : 'border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] hover:border-[#C5A66A]'
          }`}
        >
          <ArrowLeftRight className="h-3.5 w-3.5 text-[#C5A66A]" />
          <span>{compareMode ? 'Exit Side-by-Side Comparison' : 'Compare Two Countries'}</span>
        </button>
      </div>

      {/* 3D Atlas Globe */}
      <Globe3D
        markers={markers}
        selectedMarkerId={active.id}
        onSelectMarker={(m) => setSelectedId(m.id)}
        heightClass="h-[340px] sm:h-[390px]"
        showArcsDefault={false}
        caption="Click any country marker on the 3D globe to load its intelligence dossier"
      />

      {/* Side-by-Side Comparison View */}
      {compareMode && (
        <section className="rounded-2xl border border-[#C5A66A]/60 bg-white dark:bg-[#131F1B] p-6 space-y-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-editorial text-xl font-semibold text-[#174C3C] dark:text-[#F7F6F0]">
              Side-by-Side Country Comparison
            </h2>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <select
                value={active.id}
                onChange={(e) => setSelectedId(e.target.value)}
                className="rounded-lg border border-[#E2DFD5] dark:border-[#22342D] bg-[#F7F6F0] dark:bg-[#192923] px-3 py-1.5 font-semibold"
              >
                {COUNTRY_PROFILES.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
              <span className="text-[#C5A66A] font-bold">vs</span>
              <select
                value={compareTarget.id}
                onChange={(e) => setCompareId(e.target.value)}
                className="rounded-lg border border-[#E2DFD5] dark:border-[#22342D] bg-[#F7F6F0] dark:bg-[#192923] px-3 py-1.5 font-semibold"
              >
                {COUNTRY_PROFILES.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-[#E2DFD5] dark:border-[#22342D]">
                  <th className="py-2.5 pr-4 uppercase tracking-wider text-[#252B29]/60 dark:text-[#ECEBE4]/60">Metric ({active.dataYear})</th>
                  <th className="py-2.5 px-4 font-editorial text-base text-[#174C3C] dark:text-[#F7F6F0]">{active.name}</th>
                  <th className="py-2.5 pl-4 font-editorial text-base text-[#174C3C] dark:text-[#F7F6F0]">{compareTarget.name}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2DFD5] dark:divide-[#22342D]">
                <tr>
                  <td className="py-2.5 pr-4 font-semibold">Capital & Region</td>
                  <td className="py-2.5 px-4">{active.capital} ({active.region})</td>
                  <td className="py-2.5 pl-4">{compareTarget.capital} ({compareTarget.region})</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 font-semibold">Population</td>
                  <td className="py-2.5 px-4 tabular-nums">{active.population}</td>
                  <td className="py-2.5 pl-4 tabular-nums">{compareTarget.population}</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 font-semibold">Nominal GDP</td>
                  <td className="py-2.5 px-4 tabular-nums">${active.gdpTrillions}T</td>
                  <td className="py-2.5 pl-4 tabular-nums">${compareTarget.gdpTrillions}T</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 font-semibold">GDP per Capita</td>
                  <td className="py-2.5 px-4 tabular-nums">${active.gdpPerCapitaUsd.toLocaleString()}</td>
                  <td className="py-2.5 pl-4 tabular-nums">${compareTarget.gdpPerCapitaUsd.toLocaleString()}</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 font-semibold">Government System</td>
                  <td className="py-2.5 px-4">{active.governmentSystem}</td>
                  <td className="py-2.5 pl-4">{compareTarget.governmentSystem}</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 font-semibold">Alliances & Blocs</td>
                  <td className="py-2.5 px-4">{active.alliances.join(', ')}</td>
                  <td className="py-2.5 pl-4">{compareTarget.alliances.join(', ')}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Country Directory + Full 18-Field Intelligence Dossier */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-4 space-y-3">
          <div className="rounded-xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] p-3 space-y-2.5">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search country or capital..."
              className="w-full rounded-lg border border-[#E2DFD5] dark:border-[#22342D] bg-[#F7F6F0] dark:bg-[#182621] px-3 py-2 text-xs outline-none"
            />
            <select
              value={regionFilter}
              onChange={(e) => setRegionFilter(e.target.value)}
              className="w-full rounded-lg border border-[#E2DFD5] dark:border-[#22342D] bg-transparent px-3 py-1.5 text-xs font-medium outline-none"
            >
              {regions.map((r) => (
                <option key={r} value={r} className="bg-white dark:bg-[#131F1B]">Region: {r}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2 max-h-[760px] overflow-y-auto pr-1">
            {filtered.map((c) => {
              const sel = c.id === active.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedId(c.id)}
                  className={`w-full flex items-center gap-3 rounded-xl border p-3 text-left transition-colors ${
                    sel
                      ? 'border-[#174C3C] bg-[#174C3C] text-[#F7F6F0]'
                      : 'border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] hover:border-[#C5A66A]'
                  }`}
                >
                  <CountryFlagEmblem colors={c.flagSvgColors} isoCode={c.isoCode} name={c.name} size="sm" />
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold truncate">{c.name}</div>
                    <div className={`text-[11px] truncate ${sel ? 'text-[#A7BDAA]' : 'text-[#252B29]/65 dark:text-[#ECEBE4]/65'}`}>
                      {c.capital} • {c.region}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <article className="lg:col-span-8 rounded-2xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E2DFD5] dark:border-[#22342D] pb-5">
            <div className="flex items-center gap-4">
              <CountryFlagEmblem colors={active.flagSvgColors} isoCode={active.isoCode} name={active.name} size="lg" />
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#C5A66A]">
                  {active.region} • {active.coordinatesLabel}
                </div>
                <h2 className="font-editorial text-3xl font-semibold text-[#174C3C] dark:text-[#F7F6F0]">
                  {active.name}
                </h2>
                <div className="text-xs text-[#252B29]/70 dark:text-[#ECEBE4]/70">
                  Capital: {active.capital} • Currency: {active.currency} • {active.dataYear}
                </div>
              </div>
            </div>
            <SaveToLibraryButton
              itemId={active.id}
              itemType="country"
              title={`${active.name} Country Intelligence`}
              category={active.region}
              region={active.region}
              progressPct={100}
            />
          </div>

          {/* Vital Metrics Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="rounded-xl bg-[#F7F6F0] dark:bg-[#182621] p-3.5 border border-[#E2DFD5] dark:border-[#22342D]">
              <div className="text-[#252B29]/60 dark:text-[#ECEBE4]/60 flex items-center gap-1"><Users className="h-3.5 w-3.5" /> Population</div>
              <div className="mt-1 font-semibold tabular-nums">{active.population}</div>
            </div>
            <div className="rounded-xl bg-[#F7F6F0] dark:bg-[#182621] p-3.5 border border-[#E2DFD5] dark:border-[#22342D]">
              <div className="text-[#252B29]/60 dark:text-[#ECEBE4]/60 flex items-center gap-1"><Landmark className="h-3.5 w-3.5" /> Nominal GDP</div>
              <div className="mt-1 font-semibold tabular-nums">${active.gdpTrillions} Trillion</div>
            </div>
            <div className="rounded-xl bg-[#F7F6F0] dark:bg-[#182621] p-3.5 border border-[#E2DFD5] dark:border-[#22342D]">
              <div className="text-[#252B29]/60 dark:text-[#ECEBE4]/60">GDP / Capita</div>
              <div className="mt-1 font-semibold tabular-nums">${active.gdpPerCapitaUsd.toLocaleString()}</div>
            </div>
            <div className="rounded-xl bg-[#F7F6F0] dark:bg-[#182621] p-3.5 border border-[#E2DFD5] dark:border-[#22342D]">
              <div className="text-[#252B29]/60 dark:text-[#ECEBE4]/60">System</div>
              <div className="mt-1 font-semibold line-clamp-2">{active.governmentSystem}</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs leading-relaxed">
            <div className="space-y-1.5">
              <h3 className="font-bold uppercase tracking-wider text-[#174C3C] dark:text-[#C5A66A]">Political Structure & Leadership</h3>
              <p className="text-[#252B29]/85 dark:text-[#ECEBE4]/85">{active.politicalStructure}</p>
              <p className="text-[#252B29]/70 dark:text-[#ECEBE4]/70">{active.leadershipNote}</p>
              <p className="text-[#252B29]/70 dark:text-[#ECEBE4]/70"><strong>Languages:</strong> {active.languages.join(', ')}</p>
            </div>
            <div className="space-y-1.5">
              <h3 className="font-bold uppercase tracking-wider text-[#174C3C] dark:text-[#C5A66A]">Economy & Major Industries</h3>
              <p className="text-[#252B29]/85 dark:text-[#ECEBE4]/85">{active.gdpOverview}</p>
              <p className="text-[#252B29]/75 dark:text-[#ECEBE4]/75"><strong>Industries:</strong> {active.majorIndustries.join(' • ')}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs leading-relaxed">
            <div className="rounded-xl bg-[#F7F6F0] dark:bg-[#182621] p-4 border border-[#E2DFD5] dark:border-[#22342D] space-y-1.5">
              <h3 className="font-bold uppercase tracking-wider text-[#174C3C] dark:text-[#C5A66A] flex items-center gap-1.5">
                <Globe className="h-3.5 w-3.5" /> Foreign Policy & Alliances
              </h3>
              <p>{active.foreignPolicy}</p>
              <p><strong>Key Blocs:</strong> {active.alliances.join(' • ')}</p>
              <p className="text-[#252B29]/75 dark:text-[#ECEBE4]/75">{active.diplomaticRelations.join(' ')}</p>
            </div>
            <div className="rounded-xl bg-[#F7F6F0] dark:bg-[#182621] p-4 border border-[#E2DFD5] dark:border-[#22342D] space-y-1.5">
              <h3 className="font-bold uppercase tracking-wider text-[#174C3C] dark:text-[#C5A66A] flex items-center gap-1.5">
                <Shield className="h-3.5 w-3.5" /> Defense & Strategic Geography
              </h3>
              <p>{active.militaryOverview}</p>
              <p><strong>Geography:</strong> {active.geographicalImportance}</p>
            </div>
          </div>

          <div className="space-y-2 text-xs leading-relaxed">
            <h3 className="font-bold uppercase tracking-wider text-[#174C3C] dark:text-[#C5A66A] flex items-center gap-1.5">
              <Compass className="h-3.5 w-3.5" /> Historical Background
            </h3>
            <p className="text-[#252B29]/85 dark:text-[#ECEBE4]/85">{active.historicalBackground}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="rounded-xl border border-[#E2DFD5] dark:border-[#22342D] p-4">
              <h4 className="font-bold uppercase tracking-wider text-[#174C3C] dark:text-[#A7BDAA] mb-2">Structural Challenges</h4>
              <ul className="list-disc pl-4 space-y-1">
                {active.challengesAndOpportunities.challenges.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-[#E2DFD5] dark:border-[#22342D] p-4">
              <h4 className="font-bold uppercase tracking-wider text-[#174C3C] dark:text-[#C5A66A] mb-2">Strategic Opportunities</h4>
              <ul className="list-disc pl-4 space-y-1">
                {active.challengesAndOpportunities.opportunities.map((o, i) => (
                  <li key={i}>{o}</li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
};

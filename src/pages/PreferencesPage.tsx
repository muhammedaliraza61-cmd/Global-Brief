import React from 'react';
import { Monitor, Moon, Sun } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FontSizeOption, LanguageCode, ReadingDensity, ThemePreference } from '../types';

const REGION_OPTIONS = [
  'Global',
  'South Asia',
  'Middle East',
  'Europe',
  'East Asia',
  'Africa',
  'North America',
  'Latin America',
];

const TOPIC_OPTIONS = [
  'Geopolitics',
  'International Relations',
  'Global Economy',
  'World History',
  'Diplomacy',
  'Climate & Energy',
  'Semiconductors & AI',
  'Security',
];

const COUNTRY_OPTIONS = [
  'Pakistan',
  'China',
  'United States',
  'India',
  'Turkey',
  'Saudi Arabia',
  'United Kingdom',
  'Germany',
  'Brazil',
  'Japan',
];

export const PreferencesPage: React.FC = () => {
  const { state, updatePreferences, showToast } = useApp();
  const p = state.profile;

  const toggleArrayPref = (key: 'preferredRegions' | 'preferredTopics' | 'preferredCountries', value: string) => {
    const current = p[key];
    const exists = current.includes(value);
    const next = exists ? current.filter((x) => x !== value) : [...current, value];
    void updatePreferences({ [key]: next });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-editorial">
      <div className="border-b border-[#E2DFD5] dark:border-[#22342D] pb-4">
        <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C5A66A]">
          Personalization & Reading Environment
        </div>
        <h1 className="mt-1 font-editorial text-3xl font-semibold text-[#174C3C] dark:text-[#F7F6F0]">
          Preferences & Editorial Controls
        </h1>
        <p className="mt-1 text-xs text-[#252B29]/75 dark:text-[#ECEBE4]/75">
          Customize display theme, typography scale, reading density, language, and regional priorities for your Dashboard feed.
        </p>
      </div>

      {/* Display & Typography */}
      <section className="rounded-2xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] p-6 space-y-6">
        <div className="space-y-2">
          <h2 className="font-editorial text-xl font-semibold text-[#174C3C] dark:text-[#F7F6F0]">
            Appearance Theme
          </h2>
          <div className="grid grid-cols-3 gap-3 text-xs font-semibold">
            {(
              [
                { id: 'light', label: 'Warm Ivory (Light)', icon: Sun },
                { id: 'dark', label: 'Deep Forest (Dark)', icon: Moon },
                { id: 'system', label: 'System Default', icon: Monitor },
              ] as { id: ThemePreference; label: string; icon: React.FC<{ className?: string }> }[]
            ).map((opt) => {
              const Icon = opt.icon;
              const active = p.theme === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    void updatePreferences({ theme: opt.id });
                    showToast(`Theme set to ${opt.label}.`);
                  }}
                  className={`flex items-center justify-center gap-2 rounded-xl border py-3 transition-colors ${
                    active
                      ? 'border-[#174C3C] bg-[#174C3C] text-[#F7F6F0]'
                      : 'border-[#E2DFD5] dark:border-[#22342D] bg-[#F7F6F0] dark:bg-[#182621]'
                  }`}
                >
                  <Icon className="h-4 w-4 text-[#C5A66A]" />
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div>
            <label className="block font-semibold mb-1.5">Interface Language</label>
            <select
              value={p.language}
              onChange={(e) => {
                void updatePreferences({ language: e.target.value as LanguageCode });
                showToast('Language preference updated.');
              }}
              className="w-full rounded-lg border border-[#E2DFD5] dark:border-[#22342D] bg-[#F7F6F0] dark:bg-[#182621] px-3 py-2 font-medium outline-none"
            >
              <option value="en">English (EN)</option>
              <option value="ur">Urdu (اردو)</option>
            </select>
          </div>
          <div>
            <label className="block font-semibold mb-1.5">Reading Density</label>
            <select
              value={p.readingDensity}
              onChange={(e) => {
                void updatePreferences({ readingDensity: e.target.value as ReadingDensity });
                showToast('Reading density updated.');
              }}
              className="w-full rounded-lg border border-[#E2DFD5] dark:border-[#22342D] bg-[#F7F6F0] dark:bg-[#182621] px-3 py-2 font-medium outline-none"
            >
              <option value="comfortable">Comfortable (Editorial Spacing)</option>
              <option value="compact">Compact (High Information)</option>
            </select>
          </div>
          <div>
            <label className="block font-semibold mb-1.5">Font Size Scale</label>
            <select
              value={p.fontSize}
              onChange={(e) => {
                void updatePreferences({ fontSize: e.target.value as FontSizeOption });
                showToast('Font size updated.');
              }}
              className="w-full rounded-lg border border-[#E2DFD5] dark:border-[#22342D] bg-[#F7F6F0] dark:bg-[#182621] px-3 py-2 font-medium outline-none"
            >
              <option value="sm">Small (14.5px)</option>
              <option value="md">Standard (16px)</option>
              <option value="lg">Large (17.5px)</option>
            </select>
          </div>
        </div>
      </section>

      {/* Regional, Topic, Country Personalization */}
      <section className="rounded-2xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] p-6 space-y-6">
        <div className="space-y-2.5">
          <h2 className="font-editorial text-xl font-semibold text-[#174C3C] dark:text-[#F7F6F0]">
            Preferred Regions (Prioritized on Dashboard)
          </h2>
          <div className="flex flex-wrap gap-2">
            {REGION_OPTIONS.map((reg) => {
              const active = p.preferredRegions.includes(reg);
              return (
                <button
                  key={reg}
                  type="button"
                  onClick={() => toggleArrayPref('preferredRegions', reg)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'border-[#174C3C] bg-[#174C3C] text-[#F7F6F0]'
                      : 'border-[#E2DFD5] dark:border-[#22342D] bg-[#F7F6F0] dark:bg-[#182621]'
                  }`}
                >
                  {reg}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2.5">
          <h2 className="font-editorial text-xl font-semibold text-[#174C3C] dark:text-[#F7F6F0]">
            Preferred Subjects & Issues
          </h2>
          <div className="flex flex-wrap gap-2">
            {TOPIC_OPTIONS.map((topic) => {
              const active = p.preferredTopics.includes(topic);
              return (
                <button
                  key={topic}
                  type="button"
                  onClick={() => toggleArrayPref('preferredTopics', topic)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'border-[#174C3C] bg-[#174C3C] text-[#F7F6F0]'
                      : 'border-[#E2DFD5] dark:border-[#22342D] bg-[#F7F6F0] dark:bg-[#182621]'
                  }`}
                >
                  {topic}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2.5">
          <h2 className="font-editorial text-xl font-semibold text-[#174C3C] dark:text-[#F7F6F0]">
            Followed Countries
          </h2>
          <div className="flex flex-wrap gap-2">
            {COUNTRY_OPTIONS.map((country) => {
              const active = p.preferredCountries.includes(country);
              return (
                <button
                  key={country}
                  type="button"
                  onClick={() => toggleArrayPref('preferredCountries', country)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'border-[#174C3C] bg-[#174C3C] text-[#F7F6F0]'
                      : 'border-[#E2DFD5] dark:border-[#22342D] bg-[#F7F6F0] dark:bg-[#182621]'
                  }`}
                >
                  {country}
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

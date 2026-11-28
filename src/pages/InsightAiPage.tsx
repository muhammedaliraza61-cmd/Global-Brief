import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, Compass, Loader2, Send, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface StructuredResearch {
  summary: string;
  historicalContext: string;
  keyFacts: string[];
  analyticalPerspectives: string[];
  caveatsAndUncertainty: string;
}

const SAMPLE_PROMPTS = [
  'Why is the Strait of Hormuz strategically sensitive for global energy markets?',
  'Explain the causes and lasting geopolitical consequences of the 1944 Bretton Woods Conference.',
  'How does the Indus Waters Treaty function between Pakistan and India?',
  'Why are EUV lithography machines a critical bottleneck in US–China semiconductor competition?',
];

export const InsightAiPage: React.FC = () => {
  const { logActivity } = useApp();
  const [question, setQuestion] = useState('');
  const [focusContext, setFocusContext] = useState('International Relations & History');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    question: string;
    structured: StructuredResearch;
    generatedAt: string;
  } | null>(null);

  const runResearch = async (qText: string) => {
    const trimmed = qText.trim();
    if (trimmed.length < 3) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/ai/research', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: trimmed, context: focusContext }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Unable to generate research briefing.');
      }
      setResult(data);
      void logActivity('ai', 'INSIGHT AI Research Query', trimmed.slice(0, 140));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Network error reaching INSIGHT AI.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-editorial max-w-4xl mx-auto">
      <div className="border-b border-[#E2DFD5] dark:border-[#22342D] pb-5">
        <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C5A66A] flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5" /> Server-Secured Research Companion
        </div>
        <h1 className="mt-1 font-editorial text-3xl font-semibold text-[#174C3C] dark:text-[#F7F6F0]">
          INSIGHT AI — Understand the World.
        </h1>
        <p className="mt-1 text-sm text-[#252B29]/75 dark:text-[#ECEBE4]/75">
          Ask complex questions about geopolitics, historical turning points, treaties, or global economics. Responses separate verified factual foundations from analytical perspectives.
        </p>
      </div>

      {/* Prompt Composer */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void runResearch(question);
        }}
        className="rounded-2xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] p-6 space-y-4 shadow-xs"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-[#174C3C] dark:text-[#A7BDAA]">Analytical Lens:</span>
          <select
            value={focusContext}
            onChange={(e) => setFocusContext(e.target.value)}
            className="rounded-lg border border-[#E2DFD5] dark:border-[#22342D] bg-[#F7F6F0] dark:bg-[#182621] px-3 py-1.5 font-medium outline-none"
          >
            <option>International Relations & History</option>
            <option>Geopolitics & Maritime Security</option>
            <option>Global Economy & Institutions</option>
            <option>Comparative Political Systems</option>
          </select>
        </div>

        <textarea
          rows={3}
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask anything — e.g., 'Explain the strategic importance of the Bab el-Mandeb Strait and its historical context...'"
          className="w-full rounded-xl border border-[#E2DFD5] dark:border-[#22342D] bg-[#F7F6F0] dark:bg-[#182621] p-3.5 text-sm outline-none focus:border-[#174C3C] dark:focus:border-[#C5A66A]"
        />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-[11px] text-[#252B29]/60 dark:text-[#ECEBE4]/60">
            Powered securely on the server; never fabricates URLs or live wire claims.
          </span>
          <button
            type="submit"
            disabled={loading || question.trim().length < 3}
            className="inline-flex items-center gap-2 rounded-lg bg-[#174C3C] px-5 py-2.5 text-xs font-semibold text-[#F7F6F0] hover:bg-[#123c2f] disabled:opacity-50"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4 text-[#C5A66A]" />}
            <span>{loading ? 'Synthesizing Briefing...' : 'Generate Research Briefing'}</span>
          </button>
        </div>
      </form>

      {/* Starter Questions */}
      <div className="space-y-2">
        <div className="text-xs font-semibold uppercase tracking-wider text-[#252B29]/60 dark:text-[#ECEBE4]/60">
          Suggested Research Prompts
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {SAMPLE_PROMPTS.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => {
                setQuestion(p);
                void runResearch(p);
              }}
              className="text-left rounded-xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] p-3.5 text-xs font-medium hover:border-[#C5A66A] transition-colors"
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-red-300 bg-red-50 dark:bg-red-950/30 p-4 text-xs text-red-700 dark:text-red-300 flex items-start gap-2">
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {result && (
        <article className="rounded-2xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="border-b border-[#E2DFD5] dark:border-[#22342D] pb-4">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#C5A66A]">
              Structured Briefing • {new Date(result.generatedAt).toLocaleString()}
            </div>
            <h2 className="mt-1 font-editorial text-2xl font-semibold text-[#174C3C] dark:text-[#F7F6F0]">
              {result.question}
            </h2>
          </div>

          <section className="space-y-1.5">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#174C3C] dark:text-[#A7BDAA]">
              Executive Summary
            </h3>
            <p className="text-sm sm:text-base leading-relaxed text-[#252B29]/90 dark:text-[#ECEBE4]/90">
              {result.structured.summary}
            </p>
          </section>

          <section className="rounded-xl bg-[#F7F6F0] dark:bg-[#182621] p-4 border border-[#E2DFD5] dark:border-[#22342D] space-y-1.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#174C3C] dark:text-[#C5A66A] flex items-center gap-1.5">
              <Compass className="h-3.5 w-3.5" /> Historical Context
            </h3>
            <p className="text-xs sm:text-sm leading-relaxed text-[#252B29]/85 dark:text-[#ECEBE4]/85">
              {result.structured.historicalContext}
            </p>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <section className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#174C3C] dark:text-[#A7BDAA] flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#174C3C] dark:text-[#52B788]" /> Established Key Facts
              </h3>
              <ul className="list-disc pl-4 space-y-1.5 text-xs leading-relaxed">
                {result.structured.keyFacts?.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
            </section>

            <section className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#174C3C] dark:text-[#A7BDAA]">
                Analytical Perspectives & Interests
              </h3>
              <ul className="list-disc pl-4 space-y-1.5 text-xs leading-relaxed">
                {result.structured.analyticalPerspectives?.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            </section>
          </div>

          <section className="rounded-xl border border-[#C5A66A]/50 bg-[#C5A66A]/10 p-4 text-xs">
            <strong className="uppercase tracking-wider text-[#174C3C] dark:text-[#C5A66A]">
              Caveats & Uncertainty:{' '}
            </strong>
            <span>{result.structured.caveatsAndUncertainty}</span>
          </section>
        </article>
      )}
    </div>
  );
};

import React, { useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, CheckCircle2, Compass, HelpCircle, Layers, MapPin, ShieldCheck, Sparkles, XCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  DAILY_KNOWLEDGE_BRIEF,
  FACT_FICTION_ITEMS,
  GUESS_COUNTRY_CHALLENGES,
  LEARNING_QUIZ_QUESTIONS,
  MAP_CHALLENGES,
  TIMELINE_CHALLENGES,
} from '../data/learningData';
import { LearningQuestion } from '../types';

type ModeId = 'quiz' | 'guess-country' | 'timeline' | 'map' | 'fact-fiction' | 'daily-brief';

const QUIZ_CATEGORIES: LearningQuestion['category'][] = [
  'International News',
  'World Geography',
  'History',
  'Political Systems',
  'International Organizations',
  'Global Economics',
];

export const LearningCenterPage: React.FC = () => {
  const { state, recordQuizAttempt, markBriefCompleted } = useApp();
  const [mode, setMode] = useState<ModeId>('quiz');

  // Quiz state
  const [quizCategory, setQuizCategory] = useState<'All' | LearningQuestion['category']>('All');
  const [qIdx, setQIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  // Guess country state
  const [gcIdx, setGcIdx] = useState(0);
  const [clueStep, setClueStep] = useState(1);
  const [gcGuess, setGcGuess] = useState('');
  const [gcResult, setGcResult] = useState<'idle' | 'correct' | 'revealed'>('idle');

  // Timeline challenge state
  const [tlIdx, setTlIdx] = useState(0);
  const [tlOrder, setTlOrder] = useState(() =>
    [...TIMELINE_CHALLENGES[0].items].sort((a, b) => a.label.localeCompare(b.label))
  );
  const [tlChecked, setTlChecked] = useState(false);

  // Map challenge state
  const [mapIdx, setMapIdx] = useState(0);
  const [mapAnswer, setMapAnswer] = useState<string | null>(null);

  // Fact or fiction state
  const [ffIdx, setFfIdx] = useState(0);
  const [ffAnswer, setFfAnswer] = useState<boolean | null>(null);

  const activeQuizPool = useMemo(
    () =>
      quizCategory === 'All'
        ? LEARNING_QUIZ_QUESTIONS.slice(0, 8)
        : LEARNING_QUIZ_QUESTIONS.filter((q) => q.category === quizCategory),
    [quizCategory]
  );

  const currentQuestion = activeQuizPool[qIdx];

  const handleSelectQuizOption = (idx: number) => {
    if (selectedOpt !== null || !currentQuestion) return;
    setSelectedOpt(idx);
    if (idx === currentQuestion.correctIndex) {
      setQuizScore((s) => s + 1);
    }
  };

  const handleNextQuestion = () => {
    if (qIdx + 1 >= activeQuizPool.length) {
      setQuizFinished(true);
      void recordQuizAttempt({
        mode: 'quiz',
        category: quizCategory === 'All' ? 'Daily World Quiz' : quizCategory,
        score: quizScore,
        totalQuestions: activeQuizPool.length,
      });
    } else {
      setQIdx((i) => i + 1);
      setSelectedOpt(null);
    }
  };

  const restartQuiz = (nextCat: 'All' | LearningQuestion['category'] = quizCategory) => {
    setQuizCategory(nextCat);
    setQIdx(0);
    setSelectedOpt(null);
    setQuizScore(0);
    setQuizFinished(false);
  };

  const currentCountryItem = GUESS_COUNTRY_CHALLENGES[gcIdx];
  const handleGuessSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const norm = gcGuess.trim().toLowerCase();
    if (!norm) return;
    if (norm === currentCountryItem.countryName.toLowerCase()) {
      setGcResult('correct');
      void recordQuizAttempt({
        mode: 'guess-country',
        category: `Guess the Country: ${currentCountryItem.countryName}`,
        score: 1,
        totalQuestions: 1,
      });
    } else if (clueStep < currentCountryItem.clues.length) {
      setClueStep((c) => c + 1);
    } else {
      setGcResult('revealed');
    }
  };

  const currentTl = TIMELINE_CHALLENGES[tlIdx];
  const moveTlItem = (index: number, dir: -1 | 1) => {
    const nextIdx = index + dir;
    if (nextIdx < 0 || nextIdx >= tlOrder.length) return;
    const copy = [...tlOrder];
    const [moved] = copy.splice(index, 1);
    copy.splice(nextIdx, 0, moved);
    setTlOrder(copy);
    setTlChecked(false);
  };
  const isTlCorrect = tlOrder.every((item, idx) => idx === 0 || item.year >= tlOrder[idx - 1].year);

  const currentMap = MAP_CHALLENGES[mapIdx];
  const currentFf = FACT_FICTION_ITEMS[ffIdx];

  const tabs: { id: ModeId; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'quiz', label: 'Daily World Quiz', icon: HelpCircle },
    { id: 'guess-country', label: 'Guess the Country', icon: Compass },
    { id: 'timeline', label: 'Timeline Challenge', icon: Layers },
    { id: 'map', label: 'Map Challenge', icon: MapPin },
    { id: 'fact-fiction', label: 'Fact or Fiction', icon: ShieldCheck },
    { id: 'daily-brief', label: 'Daily Knowledge Brief', icon: Sparkles },
  ];

  return (
    <div className="space-y-8 animate-editorial">
      <div className="border-b border-[#E2DFD5] dark:border-[#22342D] pb-5">
        <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C5A66A]">
          Interactive Mastery & Civic Literacy
        </div>
        <h1 className="mt-1 font-editorial text-3xl font-semibold text-[#174C3C] dark:text-[#F7F6F0]">
          Global Learning Center
        </h1>
        <p className="mt-1 text-sm text-[#252B29]/75 dark:text-[#ECEBE4]/75">
          Test your command of international news, world geography, history, political systems, organizations, and global economics.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMode(tab.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? 'border-[#174C3C] bg-[#174C3C] text-[#F7F6F0]'
                    : 'border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] hover:border-[#C5A66A]'
                }`}
              >
                <Icon className="h-3.5 w-3.5 text-[#C5A66A]" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mode 1: Daily World Quiz */}
      {mode === 'quiz' && (
        <section className="rounded-2xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-editorial text-2xl font-semibold text-[#174C3C] dark:text-[#F7F6F0]">
              Daily World Quiz
            </h2>
            <select
              value={quizCategory}
              onChange={(e) => restartQuiz(e.target.value as 'All' | LearningQuestion['category'])}
              className="rounded-lg border border-[#E2DFD5] dark:border-[#22342D] bg-[#F7F6F0] dark:bg-[#182621] px-3 py-1.5 text-xs font-semibold outline-none"
            >
              <option value="All">All 6 Categories</option>
              {QUIZ_CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          {quizFinished ? (
            <div className="rounded-xl bg-[#F7F6F0] dark:bg-[#182621] p-6 text-center space-y-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#C5A66A]">Session Complete</div>
              <div className="font-editorial text-4xl font-semibold text-[#174C3C] dark:text-[#F7F6F0] tabular-nums">
                {quizScore} / {activeQuizPool.length}
              </div>
              <p className="text-sm text-[#252B29]/75 dark:text-[#ECEBE4]/75">
                Your attempt has been recorded in your researcher profile.
              </p>
              <button
                type="button"
                onClick={() => restartQuiz(quizCategory)}
                className="rounded-lg bg-[#174C3C] px-5 py-2.5 text-xs font-semibold text-[#F7F6F0]"
              >
                Retake Quiz
              </button>
            </div>
          ) : currentQuestion ? (
            <div className="space-y-5">
              <div className="flex items-center justify-between text-xs text-[#252B29]/65 dark:text-[#ECEBE4]/65">
                <span className="font-semibold text-[#C5A66A]">{currentQuestion.category}</span>
                <span className="font-mono-tabular">
                  Question {qIdx + 1} of {activeQuizPool.length} • Score: {quizScore}
                </span>
              </div>
              <h3 className="font-editorial text-xl font-semibold text-[#174C3C] dark:text-[#F7F6F0]">
                {currentQuestion.question}
              </h3>

              <div className="space-y-2.5">
                {currentQuestion.options.map((opt, idx) => {
                  const answered = selectedOpt !== null;
                  const isCorrect = idx === currentQuestion.correctIndex;
                  const isChosen = idx === selectedOpt;
                  let cls =
                    'border-[#E2DFD5] dark:border-[#22342D] bg-[#F7F6F0]/60 dark:bg-[#182621] hover:border-[#C5A66A]';
                  if (answered) {
                    if (isCorrect) cls = 'border-[#174C3C] bg-[#174C3C]/12 text-[#174C3C] dark:text-[#A7BDAA]';
                    else if (isChosen) cls = 'border-red-500 bg-red-50 dark:bg-red-950/30 text-red-700 dark:text-red-300';
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={answered}
                      onClick={() => handleSelectQuizOption(idx)}
                      className={`w-full text-left rounded-xl border px-4 py-3 text-sm font-medium transition-colors flex items-center justify-between ${cls}`}
                    >
                      <span>{opt}</span>
                      {answered && isCorrect && <CheckCircle2 className="h-4 w-4 text-[#174C3C] dark:text-[#52B788]" />}
                      {answered && isChosen && !isCorrect && <XCircle className="h-4 w-4 text-red-600" />}
                    </button>
                  );
                })}
              </div>

              {selectedOpt !== null && (
                <div className="rounded-xl bg-[#F7F6F0] dark:bg-[#182621] p-4 border border-[#E2DFD5] dark:border-[#22342D] space-y-3">
                  <div className="text-xs leading-relaxed">
                    <strong className="text-[#174C3C] dark:text-[#C5A66A]">Editorial Explanation: </strong>
                    {currentQuestion.explanation}
                  </div>
                  <button
                    type="button"
                    onClick={handleNextQuestion}
                    className="rounded-lg bg-[#174C3C] px-4 py-2 text-xs font-semibold text-[#F7F6F0]"
                  >
                    {qIdx + 1 >= activeQuizPool.length ? 'Finish & Save Score' : 'Next Question →'}
                  </button>
                </div>
              )}
            </div>
          ) : null}
        </section>
      )}

      {/* Mode 2: Guess the Country */}
      {mode === 'guess-country' && (
        <section className="rounded-2xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] p-6 sm:p-8 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="font-editorial text-2xl font-semibold text-[#174C3C] dark:text-[#F7F6F0]">
              Guess the Country
            </h2>
            <span className="text-xs font-mono-tabular text-[#C5A66A]">
              Round {gcIdx + 1} / {GUESS_COUNTRY_CHALLENGES.length}
            </span>
          </div>

          <div className="space-y-2.5">
            {currentCountryItem.clues.slice(0, clueStep).map((clue, i) => (
              <div key={i} className="rounded-xl bg-[#F7F6F0] dark:bg-[#182621] p-4 border border-[#E2DFD5] dark:border-[#22342D] text-sm">
                <span className="font-bold text-[#C5A66A] mr-2">Clue {i + 1}:</span>
                {clue}
              </div>
            ))}
          </div>

          {gcResult === 'idle' ? (
            <form onSubmit={handleGuessSubmit} className="flex flex-wrap gap-2.5">
              <input
                type="text"
                value={gcGuess}
                onChange={(e) => setGcGuess(e.target.value)}
                placeholder="Type country name..."
                className="flex-1 min-w-48 rounded-lg border border-[#E2DFD5] dark:border-[#22342D] bg-[#F7F6F0] dark:bg-[#182621] px-3.5 py-2 text-sm outline-none"
              />
              <button type="submit" className="rounded-lg bg-[#174C3C] px-4 py-2 text-xs font-semibold text-[#F7F6F0]">
                Submit Guess
              </button>
              {clueStep < currentCountryItem.clues.length && (
                <button
                  type="button"
                  onClick={() => setClueStep((s) => s + 1)}
                  className="rounded-lg border border-[#E2DFD5] dark:border-[#22342D] px-4 py-2 text-xs font-semibold"
                >
                  Reveal Next Clue
                </button>
              )}
            </form>
          ) : (
            <div className="rounded-xl border border-[#C5A66A]/60 bg-[#C5A66A]/10 p-4 space-y-2">
              <div className="font-editorial text-lg font-semibold text-[#174C3C] dark:text-[#F7F6F0]">
                {gcResult === 'correct' ? 'Correct!' : 'Answer Revealed:'} {currentCountryItem.countryName} ({currentCountryItem.region})
              </div>
              <p className="text-xs text-[#252B29]/80 dark:text-[#ECEBE4]/80">{currentCountryItem.fact}</p>
              <button
                type="button"
                onClick={() => {
                  const next = (gcIdx + 1) % GUESS_COUNTRY_CHALLENGES.length;
                  setGcIdx(next);
                  setClueStep(1);
                  setGcGuess('');
                  setGcResult('idle');
                }}
                className="rounded-lg bg-[#174C3C] px-4 py-2 text-xs font-semibold text-[#F7F6F0]"
              >
                Next Country Challenge →
              </button>
            </div>
          )}
        </section>
      )}

      {/* Mode 3: Historical Timeline Challenge */}
      {mode === 'timeline' && (
        <section className="rounded-2xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-editorial text-2xl font-semibold text-[#174C3C] dark:text-[#F7F6F0]">
                Historical Timeline Challenge
              </h2>
              <p className="text-xs text-[#252B29]/70 dark:text-[#ECEBE4]/70">
                Arrange these events in chronological order from earliest (top) to latest (bottom): {currentTl.title}
              </p>
            </div>
            <select
              value={tlIdx}
              onChange={(e) => {
                const i = Number(e.target.value);
                setTlIdx(i);
                setTlOrder([...TIMELINE_CHALLENGES[i].items].sort((a, b) => a.label.localeCompare(b.label)));
                setTlChecked(false);
              }}
              className="rounded-lg border border-[#E2DFD5] dark:border-[#22342D] bg-[#F7F6F0] dark:bg-[#182621] px-3 py-1.5 text-xs font-semibold"
            >
              {TIMELINE_CHALLENGES.map((r, i) => (
                <option key={r.id} value={i}>{r.title}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2.5">
            {tlOrder.map((item, idx) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-[#E2DFD5] dark:border-[#22342D] bg-[#F7F6F0] dark:bg-[#182621] px-4 py-3"
              >
                <div className="text-sm font-medium">
                  <span className="font-mono-tabular text-xs font-bold text-[#C5A66A] mr-2">#{idx + 1}</span>
                  {item.label}
                  {tlChecked && (
                    <span className="ml-2 font-mono-tabular text-xs text-[#174C3C] dark:text-[#A7BDAA]">
                      ({item.year < 0 ? `${Math.abs(item.year)} BCE` : item.year})
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => moveTlItem(idx, -1)}
                    disabled={idx === 0}
                    className="rounded border border-[#E2DFD5] dark:border-[#22342D] p-1 disabled:opacity-30"
                    aria-label="Move earlier"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveTlItem(idx, 1)}
                    disabled={idx === tlOrder.length - 1}
                    className="rounded border border-[#E2DFD5] dark:border-[#22342D] p-1 disabled:opacity-30"
                    aria-label="Move later"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setTlChecked(true);
                void recordQuizAttempt({
                  mode: 'timeline',
                  category: currentTl.title,
                  score: isTlCorrect ? 1 : 0,
                  totalQuestions: 1,
                });
              }}
              className="rounded-lg bg-[#174C3C] px-4 py-2 text-xs font-semibold text-[#F7F6F0]"
            >
              Verify Chronology
            </button>
            {tlChecked && (
              <span className={`text-xs font-semibold ${isTlCorrect ? 'text-[#174C3C] dark:text-[#52B788]' : 'text-red-600 dark:text-red-400'}`}>
                {isTlCorrect ? 'Exact chronological sequence!' : 'Out of sequence — check the revealed years and adjust.'}
              </span>
            )}
          </div>
        </section>
      )}

      {/* Mode 4: Map Challenge */}
      {mode === 'map' && (
        <section className="rounded-2xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] p-6 sm:p-8 space-y-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#C5A66A]">
              Strategic Geography • {currentMap.regionHint}
            </span>
            <span className="text-xs font-mono-tabular">
              {mapIdx + 1} / {MAP_CHALLENGES.length}
            </span>
          </div>
          <h2 className="font-editorial text-xl font-semibold text-[#174C3C] dark:text-[#F7F6F0]">
            {currentMap.prompt}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {currentMap.options.map((opt) => {
              const answered = mapAnswer !== null;
              const isCorrect = opt === currentMap.correctOption;
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={answered}
                  onClick={() => {
                    setMapAnswer(opt);
                    void recordQuizAttempt({
                      mode: 'map',
                      category: `Map Challenge: ${currentMap.regionHint}`,
                      score: isCorrect ? 1 : 0,
                      totalQuestions: 1,
                    });
                  }}
                  className={`rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors ${
                    answered && isCorrect
                      ? 'border-[#174C3C] bg-[#174C3C]/12'
                      : answered && mapAnswer === opt
                      ? 'border-red-500 bg-red-50 dark:bg-red-950/30'
                      : 'border-[#E2DFD5] dark:border-[#22342D] bg-[#F7F6F0] dark:bg-[#182621] hover:border-[#C5A66A]'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
          {mapAnswer && (
            <div className="rounded-xl bg-[#F7F6F0] dark:bg-[#182621] p-4 text-xs space-y-2">
              <p>{currentMap.explanation}</p>
              <button
                type="button"
                onClick={() => {
                  setMapIdx((i) => (i + 1) % MAP_CHALLENGES.length);
                  setMapAnswer(null);
                }}
                className="rounded-lg bg-[#174C3C] px-4 py-2 font-semibold text-[#F7F6F0]"
              >
                Next Corridor →
              </button>
            </div>
          )}
        </section>
      )}

      {/* Mode 5: Fact or Fiction */}
      {mode === 'fact-fiction' && (
        <section className="rounded-2xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] p-6 sm:p-8 space-y-5">
          <div className="flex items-center justify-between text-xs text-[#C5A66A] font-semibold uppercase tracking-wider">
            <span>Evidence Verification</span>
            <span className="font-mono-tabular">{ffIdx + 1} / {FACT_FICTION_ITEMS.length}</span>
          </div>
          <h2 className="font-editorial text-xl font-semibold text-[#174C3C] dark:text-[#F7F6F0]">
            “{currentFf.statement}”
          </h2>
          <div className="flex gap-3">
            {[true, false].map((choice) => (
              <button
                key={String(choice)}
                type="button"
                disabled={ffAnswer !== null}
                onClick={() => {
                  setFfAnswer(choice);
                  void recordQuizAttempt({
                    mode: 'fact-fiction',
                    category: 'Fact or Fiction',
                    score: choice === currentFf.isFact ? 1 : 0,
                    totalQuestions: 1,
                  });
                }}
                className="rounded-xl border border-[#E2DFD5] dark:border-[#22342D] bg-[#F7F6F0] dark:bg-[#182621] px-6 py-3 text-sm font-semibold hover:border-[#C5A66A]"
              >
                {choice ? 'Verified Fact' : 'Fiction / Misconception'}
              </button>
            ))}
          </div>
          {ffAnswer !== null && (
            <div className="rounded-xl bg-[#F7F6F0] dark:bg-[#182621] p-4 text-xs space-y-2">
              <div className="font-bold text-[#174C3C] dark:text-[#C5A66A]">
                {ffAnswer === currentFf.isFact ? 'Accurate Judgment!' : 'Look Closer:'}
              </div>
              <p>{currentFf.explanation}</p>
              <button
                type="button"
                onClick={() => {
                  setFfIdx((i) => (i + 1) % FACT_FICTION_ITEMS.length);
                  setFfAnswer(null);
                }}
                className="rounded-lg bg-[#174C3C] px-4 py-2 font-semibold text-[#F7F6F0]"
              >
                Next Statement →
              </button>
            </div>
          )}
        </section>
      )}

      {/* Mode 6: Daily Knowledge Brief */}
      {mode === 'daily-brief' && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-editorial text-2xl font-semibold text-[#174C3C] dark:text-[#F7F6F0]">
              Daily Knowledge Brief (5 One-Minute Takeaways)
            </h2>
            <span className="text-xs font-mono-tabular text-[#C5A66A]">
              {state.profile.completedBriefIds.length} / {DAILY_KNOWLEDGE_BRIEF.length} Completed
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {DAILY_KNOWLEDGE_BRIEF.map((brief) => {
              const done = state.profile.completedBriefIds.includes(brief.id);
              return (
                <div
                  key={brief.id}
                  className="rounded-2xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] p-5 flex flex-col justify-between space-y-4"
                >
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[#C5A66A]">
                      {brief.tag}
                    </div>
                    <h3 className="mt-1 font-editorial text-lg font-semibold text-[#174C3C] dark:text-[#F7F6F0]">
                      {brief.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#252B29]/80 dark:text-[#ECEBE4]/80">
                      {brief.takeaway}
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={done}
                    onClick={() => void markBriefCompleted(brief.id)}
                    className={`self-start rounded-lg px-3.5 py-1.5 text-xs font-semibold ${
                      done
                        ? 'bg-[#174C3C]/12 text-[#174C3C] dark:text-[#A7BDAA]'
                        : 'bg-[#174C3C] text-[#F7F6F0] hover:bg-[#123c2f]'
                    }`}
                  >
                    {done ? 'Brief Completed ✓' : 'Mark Brief Read'}
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};

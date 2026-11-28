import React from 'react';
import { Award, Bookmark, BookOpen, Calendar, FileEdit, Globe, Settings, SlidersHorizontal } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { UserAvatar } from '../components/EditorialMedia';

export const ProfilePage: React.FC = () => {
  const { user, state, setActivePage } = useApp();
  const { profile, libraryItems, readingHistory, quizAttempts, activities } = state;

  const avgQuizScore =
    quizAttempts.length > 0
      ? Math.round(quizAttempts.reduce((acc, a) => acc + a.percentage, 0) / quizAttempts.length)
      : 0;

  return (
    <div className="space-y-8 animate-editorial max-w-5xl mx-auto">
      {/* Identity Card */}
      <section className="rounded-2xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <UserAvatar photoDataUrl={profile.photoDataUrl} name={profile.displayName} size="lg" />
            <div className="space-y-1">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#C5A66A]">
                {profile.visibility === 'public' ? 'Public Researcher Profile' : 'Private Researcher Profile'}
              </div>
              <h1 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#174C3C] dark:text-[#F7F6F0]">
                {profile.fullName || profile.displayName}
              </h1>
              <div className="text-xs text-[#252B29]/70 dark:text-[#ECEBE4]/70 flex flex-wrap items-center gap-x-3 gap-y-1">
                <span>@{profile.username}</span>
                <span>•</span>
                <span>{profile.country}</span>
                <span>•</span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3 w-3" /> Joined {new Date(profile.registeredAtMs).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActivePage('edit-profile')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#174C3C] px-4 py-2 text-xs font-semibold text-[#F7F6F0]"
            >
              <FileEdit className="h-3.5 w-3.5 text-[#C5A66A]" /> Edit Profile
            </button>
            <button
              type="button"
              onClick={() => setActivePage('preferences')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2DFD5] dark:border-[#22342D] px-3.5 py-2 text-xs font-semibold hover:border-[#C5A66A]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" /> Preferences
            </button>
            <button
              type="button"
              onClick={() => setActivePage('account-settings')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2DFD5] dark:border-[#22342D] px-3.5 py-2 text-xs font-semibold hover:border-[#C5A66A]"
            >
              <Settings className="h-3.5 w-3.5" /> Security
            </button>
          </div>
        </div>

        <p className="mt-5 pt-5 border-t border-[#E2DFD5] dark:border-[#22342D] text-sm text-[#252B29]/80 dark:text-[#ECEBE4]/80">
          {profile.bio}
        </p>

        {!user && (
          <div className="mt-4 rounded-xl bg-[#F7F6F0] dark:bg-[#182621] border border-[#E2DFD5] dark:border-[#22342D] p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
            <span>You are currently browsing in Guest Mode (saved on this device). Sign in to sync across devices.</span>
            <button
              type="button"
              onClick={() => setActivePage('auth')}
              className="rounded-lg bg-[#174C3C] px-4 py-2 font-semibold text-[#F7F6F0]"
            >
              Sign In / Create Account
            </button>
          </div>
        )}
      </section>

      {/* Metrics */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="rounded-xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] p-5">
          <div className="text-xs text-[#252B29]/60 dark:text-[#ECEBE4]/60 flex items-center gap-1.5">
            <Bookmark className="h-3.5 w-3.5 text-[#C5A66A]" /> Saved Library
          </div>
          <div className="mt-2 font-editorial text-3xl font-semibold tabular-nums text-[#174C3C] dark:text-[#F7F6F0]">
            {libraryItems.length}
          </div>
        </div>
        <div className="rounded-xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] p-5">
          <div className="text-xs text-[#252B29]/60 dark:text-[#ECEBE4]/60 flex items-center gap-1.5">
            <BookOpen className="h-3.5 w-3.5 text-[#C5A66A]" /> Dossiers Read
          </div>
          <div className="mt-2 font-editorial text-3xl font-semibold tabular-nums text-[#174C3C] dark:text-[#F7F6F0]">
            {readingHistory.length}
          </div>
        </div>
        <div className="rounded-xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] p-5">
          <div className="text-xs text-[#252B29]/60 dark:text-[#ECEBE4]/60 flex items-center gap-1.5">
            <Award className="h-3.5 w-3.5 text-[#C5A66A]" /> Quiz Accuracy
          </div>
          <div className="mt-2 font-editorial text-3xl font-semibold tabular-nums text-[#174C3C] dark:text-[#F7F6F0]">
            {avgQuizScore}%
          </div>
        </div>
        <div className="rounded-xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] p-5">
          <div className="text-xs text-[#252B29]/60 dark:text-[#ECEBE4]/60 flex items-center gap-1.5">
            <Globe className="h-3.5 w-3.5 text-[#C5A66A]" /> Tracked Regions
          </div>
          <div className="mt-2 font-editorial text-3xl font-semibold tabular-nums text-[#174C3C] dark:text-[#F7F6F0]">
            {profile.preferredRegions.length}
          </div>
        </div>
      </section>

      {/* Interests & Recent Activity */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="rounded-2xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] p-6 space-y-4">
          <h2 className="font-editorial text-xl font-semibold text-[#174C3C] dark:text-[#F7F6F0]">
            Active Research Interests
          </h2>
          <div className="space-y-3 text-xs">
            <div>
              <div className="font-semibold text-[#C5A66A] mb-1.5">Regions</div>
              <div className="flex flex-wrap gap-1.5">
                {profile.preferredRegions.map((r) => (
                  <span key={r} className="rounded-md border border-[#E2DFD5] dark:border-[#22342D] bg-[#F7F6F0] dark:bg-[#182621] px-2.5 py-1">
                    {r}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <div className="font-semibold text-[#C5A66A] mb-1.5">Themes</div>
              <div className="flex flex-wrap gap-1.5">
                {profile.preferredTopics.map((t) => (
                  <span key={t} className="rounded-md border border-[#E2DFD5] dark:border-[#22342D] bg-[#F7F6F0] dark:bg-[#182621] px-2.5 py-1">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] p-6 space-y-4">
          <h2 className="font-editorial text-xl font-semibold text-[#174C3C] dark:text-[#F7F6F0]">
            Recent Learning Activity
          </h2>
          {activities.length === 0 ? (
            <p className="text-xs text-[#252B29]/65 dark:text-[#ECEBE4]/65">
              Read briefings, save dossiers, or take a quiz to populate your learning log.
            </p>
          ) : (
            <div className="divide-y divide-[#E2DFD5] dark:divide-[#22342D] text-xs">
              {activities.slice(0, 6).map((a) => (
                <div key={a.id} className="py-2.5 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="font-semibold truncate">{a.title}</div>
                    <div className="text-[#252B29]/65 dark:text-[#ECEBE4]/65 truncate">{a.detail}</div>
                  </div>
                  <span className="font-mono-tabular text-[11px] text-[#C5A66A] shrink-0">{a.dayKey}</span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

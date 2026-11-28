import React from 'react';
import { Bell, CheckCheck, Mail, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { NotificationChannel } from '../types';

const CHANNEL_DEFS: { id: NotificationChannel; label: string; desc: string }[] = [
  { id: 'breaking', label: 'Major Global News Updates', desc: 'High-impact international developments across verified feeds.' },
  { id: 'geopolitics', label: 'Geopolitical Briefings', desc: 'Updates to 9-section strategic theater dossiers and corridors.' },
  { id: 'daily-brief', label: 'Daily Knowledge Brief', desc: 'Morning reminder for today’s 5 one-minute international briefings.' },
  { id: 'favorite-topics', label: 'Followed Regions & Topics', desc: 'Alerts aligned with your preferred regions and issues.' },
  { id: 'saved-updates', label: 'Saved Collection Updates', desc: 'Notes when related briefings match items in your Library.' },
  { id: 'weekly-summary', label: 'Weekly Reading Summary', desc: 'Recap of articles read, quizzes completed, and milestones.' },
];

export const NotificationsPage: React.FC = () => {
  const {
    state,
    updateNotificationPrefs,
    markNotificationRead,
    markAllNotificationsRead,
    clearAllNotifications,
    setActivePage,
  } = useApp();

  const toggleChannel = (id: NotificationChannel) => {
    const cur = state.profile.notificationChannels;
    const next = cur.includes(id) ? cur.filter((c) => c !== id) : [...cur, id];
    void updateNotificationPrefs(state.profile.emailNotifications, next);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-editorial">
      <div className="border-b border-[#E2DFD5] dark:border-[#22342D] pb-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C5A66A]">
            Alert Channels & Inbox
          </div>
          <h1 className="mt-1 font-editorial text-3xl font-semibold text-[#174C3C] dark:text-[#F7F6F0]">
            Notifications Center
          </h1>
        </div>

        <div className="flex gap-2 text-xs">
          <button
            type="button"
            onClick={() => void markAllNotificationsRead()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] px-3 py-1.5 font-semibold hover:border-[#C5A66A]"
          >
            <CheckCheck className="h-3.5 w-3.5 text-[#174C3C] dark:text-[#C5A66A]" /> Mark All Read
          </button>
          <button
            type="button"
            onClick={() => void clearAllNotifications()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-red-300 px-3 py-1.5 font-semibold text-red-600 dark:text-red-400"
          >
            <Trash2 className="h-3.5 w-3.5" /> Clear All
          </button>
        </div>
      </div>

      {/* Inbox */}
      <section className="rounded-2xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] divide-y divide-[#E2DFD5] dark:divide-[#22342D]">
        {state.notifications.length === 0 ? (
          <div className="p-8 text-center text-sm text-[#252B29]/65 dark:text-[#ECEBE4]/65">
            <Bell className="h-6 w-6 text-[#C5A66A] mx-auto mb-2" />
            Your notification inbox is empty.
          </div>
        ) : (
          state.notifications.map((n) => (
            <div
              key={n.id}
              className={`p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                !n.read ? 'bg-[#174C3C]/[0.03] dark:bg-[#C5A66A]/[0.06]' : ''
              }`}
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#C5A66A]">
                  <span>{n.channel.replace('-', ' ')}</span>
                  {!n.read && <span>• UNREAD</span>}
                </div>
                <div className="font-editorial text-base font-semibold text-[#174C3C] dark:text-[#F7F6F0]">
                  {n.title}
                </div>
                <p className="text-xs text-[#252B29]/75 dark:text-[#ECEBE4]/75">{n.body}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    void markNotificationRead(n.id);
                    setActivePage(n.targetPage);
                  }}
                  className="rounded-lg bg-[#174C3C] px-3.5 py-1.5 font-semibold text-[#F7F6F0]"
                >
                  Open
                </button>
                {!n.read && (
                  <button
                    type="button"
                    onClick={() => void markNotificationRead(n.id)}
                    className="rounded-lg border border-[#E2DFD5] dark:border-[#22342D] px-3 py-1.5 font-semibold"
                  >
                    Mark Read
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </section>

      {/* Channel Controls & Explicit Email Opt-In */}
      <section className="rounded-2xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E2DFD5] dark:border-[#22342D]">
          <div>
            <h2 className="font-editorial text-xl font-semibold text-[#174C3C] dark:text-[#F7F6F0] flex items-center gap-2">
              <Mail className="h-4 w-4 text-[#C5A66A]" /> Email Notification Consent
            </h2>
            <p className="text-xs text-[#252B29]/70 dark:text-[#ECEBE4]/70 mt-0.5">
              Opt-in explicitly to receive weekly intelligence digests by email (disabled by default for privacy).
            </p>
          </div>
          <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer">
            <input
              type="checkbox"
              checked={state.profile.emailNotifications}
              onChange={(e) =>
                void updateNotificationPrefs(e.target.checked, state.profile.notificationChannels)
              }
              className="h-4 w-4 accent-[#174C3C]"
            />
            <span>{state.profile.emailNotifications ? 'Enabled' : 'Disabled'}</span>
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {CHANNEL_DEFS.map((ch) => {
            const enabled = state.profile.notificationChannels.includes(ch.id);
            return (
              <label
                key={ch.id}
                className="flex items-start justify-between gap-3 rounded-xl border border-[#E2DFD5] dark:border-[#22342D] bg-[#F7F6F0] dark:bg-[#182621] p-4 cursor-pointer"
              >
                <div>
                  <div className="text-xs font-bold text-[#174C3C] dark:text-[#F7F6F0]">{ch.label}</div>
                  <div className="text-[11px] text-[#252B29]/70 dark:text-[#ECEBE4]/70 mt-0.5">{ch.desc}</div>
                </div>
                <input
                  type="checkbox"
                  checked={enabled}
                  onChange={() => toggleChannel(ch.id)}
                  className="mt-0.5 h-4 w-4 accent-[#174C3C]"
                />
              </label>
            );
          })}
        </div>
      </section>
    </div>
  );
};

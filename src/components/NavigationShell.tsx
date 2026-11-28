import React, { useEffect, useRef, useState } from 'react';
import {
  Bell,
  Bookmark,
  BookOpen,
  ChevronDown,
  Compass,
  FileEdit,
  Globe,
  History,
  Home,
  Landmark,
  Layers,
  LogIn,
  LogOut,
  Menu,
  Moon,
  Newspaper,
  Search,
  Settings,
  ShieldAlert,
  SlidersHorizontal,
  Sparkles,
  Sun,
  User as UserIcon,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PageId } from '../types';
import { UserAvatar } from './EditorialMedia';

const UI_TRANSLATIONS = {
  en: {
    brandSubtitle: 'THE WORLD EXPLAINED',
    searchPlaceholder: 'Explore a country, conflict, historical event or global issue...',
    sections: {
      editorial: 'Editorial & Intelligence',
      knowledge: 'Deep Knowledge',
      workspace: 'Personal Research',
    },
    nav: {
      dashboard: 'Main Dashboard',
      news: 'World News',
      geopolitics: 'Geopolitics',
      history: 'World History',
      countries: 'Countries & Atlas',
      economy: 'Global Economy',
      thinktank: 'Think Tank',
      learning: 'Learning Center',
      ai: 'INSIGHT AI',
      library: 'My Library',
    },
  },
  ur: {
    brandSubtitle: 'دنیا کی تفہیم و تجزیہ',
    searchPlaceholder: 'کسی ملک، تنازع، تاریخی واقعے یا عالمی مسئلے کو تلاش کریں...',
    sections: {
      editorial: 'عالمی خبریں و جغرافیائی سیاست',
      knowledge: 'گہرا علمی مطالعہ',
      workspace: 'ذاتی تحقیقی کتب خانہ',
    },
    nav: {
      dashboard: 'مرکزی ڈیش بورڈ',
      news: 'عالمی خبریں',
      geopolitics: 'جغرافیائی سیاست',
      history: 'عالمی تاریخ',
      countries: 'ممالک اور اطلس',
      economy: 'عالمی معیشت',
      thinktank: 'تھنک ٹینک',
      learning: 'لرننگ سینٹر',
      ai: 'انسائٹ اے آئی',
      library: 'میری لائبریری',
    },
  },
};

export const NavigationShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const {
    user,
    state,
    activePage,
    setActivePage,
    setIsSearchOpen,
    updatePreferences,
    signOutUser,
    resendVerification,
    refreshVerification,
    markNotificationRead,
    toastMessage,
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [notifPopoverOpen, setNotifPopoverOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement | null>(null);
  const notifRef = useRef<HTMLDivElement | null>(null);

  const lang = state.profile.language;
  const t = UI_TRANSLATIONS[lang];
  const unreadCount = state.notifications.filter((n) => !n.read).length;

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileMenuOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifPopoverOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const navGroups: { label: string; items: { id: PageId; label: string; icon: React.FC<{ className?: string }> }[] }[] = [
    {
      label: t.sections.editorial,
      items: [
        { id: 'dashboard', label: t.nav.dashboard, icon: Home },
        { id: 'news', label: t.nav.news, icon: Newspaper },
        { id: 'geopolitics', label: t.nav.geopolitics, icon: Globe },
        { id: 'countries', label: t.nav.countries, icon: Compass },
      ],
    },
    {
      label: t.sections.knowledge,
      items: [
        { id: 'history', label: t.nav.history, icon: History },
        { id: 'economy', label: t.nav.economy, icon: Landmark },
        { id: 'thinktank', label: t.nav.thinktank, icon: BookOpen },
        { id: 'learning', label: t.nav.learning, icon: Layers },
      ],
    },
    {
      label: t.sections.workspace,
      items: [
        { id: 'ai', label: t.nav.ai, icon: Sparkles },
        { id: 'library', label: t.nav.library, icon: Bookmark },
      ],
    },
  ];

  const handleNav = (id: PageId) => {
    setActivePage(id);
    setMobileMenuOpen(false);
    setProfileMenuOpen(false);
    setNotifPopoverOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleThemeQuick = () => {
    const next = state.profile.theme === 'dark' ? 'light' : 'dark';
    void updatePreferences({ theme: next });
  };

  const toggleLanguageQuick = () => {
    void updatePreferences({ language: lang === 'en' ? 'ur' : 'en' });
  };

  const SidebarContent = (
    <div className="flex h-full flex-col justify-between bg-[#FFFFFF] dark:bg-[#111C18] border-r border-[#E2DFD5] dark:border-[#22342D]">
      <div>
        <button
          type="button"
          onClick={() => handleNav('dashboard')}
          className="w-full text-left px-5 py-5 border-b border-[#E2DFD5] dark:border-[#22342D]"
        >
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#174C3C] text-[#F7F6F0] font-editorial font-bold text-lg border border-[#C5A66A]/60">
              I
            </span>
            <div>
              <div className="font-editorial text-xl font-semibold tracking-tight text-[#174C3C] dark:text-[#F7F6F0]">
                INSIGHT
              </div>
              <div className="text-[10px] font-medium tracking-[0.18em] text-[#C5A66A] uppercase">
                {t.brandSubtitle}
              </div>
            </div>
          </div>
        </button>

        <nav className="px-3 py-4 space-y-5 overflow-y-auto max-h-[calc(100vh-170px)]">
          {navGroups.map((group) => (
            <div key={group.label}>
              <div className="px-3 mb-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#252B29]/55 dark:text-[#A7BDAA]/70">
                {group.label}
              </div>
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = activePage === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNav(item.id)}
                      className={`w-full flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                        active
                          ? 'bg-[#174C3C] text-[#F7F6F0]'
                          : 'text-[#252B29] dark:text-[#ECEBE4] hover:bg-[#F7F6F0] dark:hover:bg-[#192923]'
                      }`}
                    >
                      <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-[#C5A66A]' : 'text-[#174C3C] dark:text-[#A7BDAA]'}`} />
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </div>

      <div className="p-4 border-t border-[#E2DFD5] dark:border-[#22342D] text-xs">
        <div className="rounded-lg bg-[#F7F6F0] dark:bg-[#16241F] p-3 border border-[#E2DFD5] dark:border-[#22342D]">
          <div className="font-semibold text-[#174C3C] dark:text-[#A7BDAA]">
            {user ? (user.emailVerified ? 'Cloud Sync Active' : 'Verify Email for Sync') : 'Guest Reading Mode'}
          </div>
          <div className="mt-0.5 text-[11px] text-[#252B29]/70 dark:text-[#ECEBE4]/70">
            {state.libraryItems.length} saved briefs • {state.readingHistory.length} explored
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#F7F6F0] dark:bg-[#0D1613] text-[#252B29] dark:text-[#ECEBE4]">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">{SidebarContent}</aside>

      {/* Mobile Drawer Sidebar */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="w-72 h-full relative z-10">{SidebarContent}</div>
          <button
            type="button"
            aria-label="Close navigation menu"
            className="flex-1 bg-black/50"
            onClick={() => setMobileMenuOpen(false)}
          />
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Sticky Editorial Topbar */}
        <header className="sticky top-0 z-30 border-b border-[#E2DFD5] dark:border-[#22342D] bg-[#F7F6F0]/95 dark:bg-[#0D1613]/95 backdrop-blur-sm">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden rounded-lg border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] p-2"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5 text-[#174C3C] dark:text-[#ECEBE4]" />
              </button>

              {/* Prominent Global Search Bar */}
              <button
                type="button"
                onClick={() => setIsSearchOpen(true)}
                className="flex-1 max-w-xl flex items-center gap-2.5 rounded-lg border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] px-3.5 py-2 text-left text-sm text-[#252B29]/65 dark:text-[#ECEBE4]/65 hover:border-[#174C3C] dark:hover:border-[#C5A66A] transition-colors"
              >
                <Search className="h-4 w-4 shrink-0 text-[#174C3C] dark:text-[#C5A66A]" />
                <span className="truncate">{t.searchPlaceholder}</span>
              </button>
            </div>

            {/* Right Utility Controls */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={toggleLanguageQuick}
                title="Switch interface language (EN / UR)"
                className="hidden sm:inline-flex items-center rounded-lg border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] px-2.5 py-1.5 text-xs font-semibold text-[#174C3C] dark:text-[#ECEBE4] hover:border-[#C5A66A]"
              >
                {lang === 'en' ? 'EN / اردو' : 'اردو / EN'}
              </button>

              <button
                type="button"
                onClick={toggleThemeQuick}
                aria-label="Toggle Light/Dark theme"
                className="rounded-lg border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] p-2 text-[#174C3C] dark:text-[#C5A66A] hover:border-[#C5A66A]"
              >
                {state.profile.theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>

              {/* Notification Bell Dropdown */}
              <div className="relative" ref={notifRef}>
                <button
                  type="button"
                  onClick={() => setNotifPopoverOpen((v) => !v)}
                  aria-label="Notifications"
                  className="relative rounded-lg border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] p-2 text-[#174C3C] dark:text-[#ECEBE4] hover:border-[#C5A66A]"
                >
                  <Bell className="h-4 w-4" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#C5A66A] px-1 text-[10px] font-bold text-[#174C3C]">
                      {unreadCount}
                    </span>
                  )}
                </button>

                {notifPopoverOpen && (
                  <div className="absolute right-0 mt-2 w-80 rounded-xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] shadow-lg overflow-hidden z-40">
                    <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#E2DFD5] dark:border-[#22342D]">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#174C3C] dark:text-[#C5A66A]">
                        Intelligence Alerts
                      </span>
                      <button
                        type="button"
                        onClick={() => handleNav('notifications')}
                        className="text-xs font-medium text-[#174C3C] dark:text-[#A7BDAA] hover:underline"
                      >
                        View All
                      </button>
                    </div>
                    <div className="max-h-72 overflow-y-auto divide-y divide-[#E2DFD5] dark:divide-[#22342D]">
                      {state.notifications.length === 0 ? (
                        <div className="p-4 text-xs text-[#252B29]/65 dark:text-[#ECEBE4]/65">
                          No notifications right now.
                        </div>
                      ) : (
                        state.notifications.slice(0, 4).map((n) => (
                          <button
                            key={n.id}
                            type="button"
                            onClick={() => {
                              void markNotificationRead(n.id);
                              handleNav(n.targetPage);
                            }}
                            className={`w-full text-left px-4 py-3 hover:bg-[#F7F6F0] dark:hover:bg-[#192923] transition-colors ${
                              !n.read ? 'bg-[#174C3C]/[0.03] dark:bg-[#C5A66A]/[0.06]' : ''
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-semibold text-[#174C3C] dark:text-[#F7F6F0] line-clamp-1">
                                {n.title}
                              </span>
                              {!n.read && <span className="text-[10px] font-semibold text-[#C5A66A]">NEW</span>}
                            </div>
                            <p className="mt-0.5 text-xs text-[#252B29]/70 dark:text-[#ECEBE4]/70 line-clamp-2">
                              {n.body}
                            </p>
                          </button>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Top-Right Profile Avatar Dropdown */}
              <div className="relative" ref={profileRef}>
                <button
                  type="button"
                  onClick={() => setProfileMenuOpen((v) => !v)}
                  className="flex items-center gap-2 rounded-lg border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] px-2 py-1 hover:border-[#C5A66A] transition-colors"
                  aria-label="Account menu"
                >
                  <UserAvatar
                    photoDataUrl={state.profile.photoDataUrl}
                    name={state.profile.displayName}
                    size="sm"
                  />
                  <span className="hidden md:block max-w-28 truncate text-xs font-semibold">
                    {state.profile.displayName}
                  </span>
                  <ChevronDown className="h-3.5 w-3.5 text-[#252B29]/60 dark:text-[#ECEBE4]/60" />
                </button>

                {profileMenuOpen && (
                  <div className="absolute right-0 mt-2 w-60 rounded-xl border border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#131F1B] shadow-lg overflow-hidden z-40">
                    <div className="px-4 py-3 border-b border-[#E2DFD5] dark:border-[#22342D]">
                      <div className="text-sm font-semibold truncate">{state.profile.displayName}</div>
                      <div className="text-xs text-[#252B29]/65 dark:text-[#ECEBE4]/65 truncate">
                        {user ? state.profile.email || `@${state.profile.username}` : 'Guest Session (Local)'}
                      </div>
                    </div>

                    <div className="py-1 text-sm">
                      <button
                        type="button"
                        onClick={() => handleNav('profile')}
                        className="w-full flex items-center gap-2.5 px-4 py-2 text-left hover:bg-[#F7F6F0] dark:hover:bg-[#192923]"
                      >
                        <UserIcon className="h-4 w-4 text-[#174C3C] dark:text-[#A7BDAA]" /> My Profile
                      </button>
                      <button
                        type="button"
                        onClick={() => handleNav('edit-profile')}
                        className="w-full flex items-center gap-2.5 px-4 py-2 text-left hover:bg-[#F7F6F0] dark:hover:bg-[#192923]"
                      >
                        <FileEdit className="h-4 w-4 text-[#174C3C] dark:text-[#A7BDAA]" /> Edit Profile
                      </button>
                      <button
                        type="button"
                        onClick={() => handleNav('library')}
                        className="w-full flex items-center gap-2.5 px-4 py-2 text-left hover:bg-[#F7F6F0] dark:hover:bg-[#192923]"
                      >
                        <Bookmark className="h-4 w-4 text-[#174C3C] dark:text-[#A7BDAA]" /> My Library
                      </button>
                      <button
                        type="button"
                        onClick={() => handleNav('notifications')}
                        className="w-full flex items-center justify-between px-4 py-2 text-left hover:bg-[#F7F6F0] dark:hover:bg-[#192923]"
                      >
                        <span className="flex items-center gap-2.5">
                          <Bell className="h-4 w-4 text-[#174C3C] dark:text-[#A7BDAA]" /> Notifications
                        </span>
                        {unreadCount > 0 && (
                          <span className="text-xs font-semibold text-[#C5A66A]">{unreadCount}</span>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleNav('preferences')}
                        className="w-full flex items-center gap-2.5 px-4 py-2 text-left hover:bg-[#F7F6F0] dark:hover:bg-[#192923]"
                      >
                        <SlidersHorizontal className="h-4 w-4 text-[#174C3C] dark:text-[#A7BDAA]" /> Preferences
                      </button>
                      <button
                        type="button"
                        onClick={() => handleNav('account-settings')}
                        className="w-full flex items-center gap-2.5 px-4 py-2 text-left hover:bg-[#F7F6F0] dark:hover:bg-[#192923]"
                      >
                        <Settings className="h-4 w-4 text-[#174C3C] dark:text-[#A7BDAA]" /> Account Settings
                      </button>
                    </div>

                    <div className="border-t border-[#E2DFD5] dark:border-[#22342D] py-1 text-sm">
                      {user ? (
                        <button
                          type="button"
                          onClick={() => {
                            setProfileMenuOpen(false);
                            void signOutUser();
                          }}
                          className="w-full flex items-center gap-2.5 px-4 py-2 text-left text-red-700 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30"
                        >
                          <LogOut className="h-4 w-4" /> Sign Out
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleNav('auth')}
                          className="w-full flex items-center gap-2.5 px-4 py-2 text-left font-semibold text-[#174C3C] dark:text-[#C5A66A] hover:bg-[#F7F6F0] dark:hover:bg-[#192923]"
                        >
                          <LogIn className="h-4 w-4" /> Sign In / Create Account
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Unverified Email Notice Banner (blocks Firestore write errors gracefully) */}
        {user && !user.emailVerified && (
          <div className="border-b border-[#C5A66A]/40 bg-[#C5A66A]/15 px-4 py-2.5 text-xs">
            <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-medium text-[#252B29] dark:text-[#F7F6F0]">
                <ShieldAlert className="h-4 w-4 text-[#174C3C] dark:text-[#C5A66A] shrink-0" />
                <span>
                  Your email ({user.email}) is not yet verified. Reading works locally; verify your email to activate encrypted cloud sync.
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => void resendVerification()}
                  className="rounded border border-[#174C3C] px-2.5 py-1 font-semibold text-[#174C3C] dark:border-[#C5A66A] dark:text-[#C5A66A]"
                >
                  Resend Verification
                </button>
                <button
                  type="button"
                  onClick={() => void refreshVerification()}
                  className="rounded bg-[#174C3C] px-2.5 py-1 font-semibold text-[#F7F6F0]"
                >
                  I Verified — Refresh
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Toast Notification */}
        {toastMessage && (
          <div className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-lg border border-[#C5A66A] bg-[#174C3C] px-4 py-2.5 text-sm text-[#F7F6F0] shadow-lg">
            <span>{toastMessage}</span>
            <button type="button" onClick={() => {}} aria-label="Dismiss notice" className="opacity-75 hover:opacity-100">
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        {/* Main Workspace */}
        <main
          className={`flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${
            state.profile.readingDensity === 'compact' ? 'py-5' : 'py-8'
          }`}
        >
          {children}
        </main>

        {/* Editorial Footer */}
        <footer className="border-t border-[#E2DFD5] dark:border-[#22342D] bg-white dark:bg-[#111C18] mt-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#252B29]/70 dark:text-[#ECEBE4]/70">
            <div>
              <span className="font-editorial font-semibold text-[#174C3C] dark:text-[#F7F6F0]">
                INSIGHT — THE WORLD EXPLAINED
              </span>{' '}
              • Read the World. Understand Its History. Discover Its Future.
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <button type="button" onClick={() => handleNav('privacy')} className="hover:text-[#174C3C] dark:hover:text-[#C5A66A]">
                Privacy Policy
              </button>
              <button type="button" onClick={() => handleNav('terms')} className="hover:text-[#174C3C] dark:hover:text-[#C5A66A]">
                Terms & Editorial Standards
              </button>
              <button type="button" onClick={() => handleNav('ai')} className="hover:text-[#174C3C] dark:hover:text-[#C5A66A]">
                INSIGHT AI
              </button>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

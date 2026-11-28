import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  browserLocalPersistence,
  browserSessionPersistence,
  createUserWithEmailAndPassword,
  deleteUser,
  EmailAuthProvider,
  onAuthStateChanged,
  reauthenticateWithCredential,
  sendEmailVerification,
  sendPasswordResetEmail,
  setPersistence,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updatePassword,
  updateProfile,
  User,
  verifyBeforeUpdateEmail,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { auth, db, googleProvider, handleFirestoreError, isFirebaseConfigured, OperationType } from '../firebase';
import { CURATED_NEWS_BRIEFS } from '../data/newsData';
import {
  ActivityLog,
  AppPersistedState,
  FontSizeOption,
  LanguageCode,
  LibraryCollection,
  LibraryItem,
  LibraryItemType,
  NewsArticle,
  NewsCategory,
  NotificationChannel,
  PageId,
  ProfileVisibility,
  QuizAttempt,
  ReadingDensity,
  ReadingHistoryItem,
  ThemePreference,
  UserNotification,
  UserProfile,
} from '../types';

const STORAGE_KEY = 'insight_world_v2';

export const DEFAULT_COLLECTION_DEFS: { id: string; name: string; description: string }[] = [
  { id: 'col_me_geo', name: 'Middle Eastern Geopolitics', description: 'Gulf realignment, Red Sea corridors, and regional diplomacy.' },
  { id: 'col_ww2', name: 'World War II', description: 'Origins, global theaters, and the 1945 UN institutional settlement.' },
  { id: 'col_ir', name: 'International Relations', description: 'Great power competition, treaties, and multilateral order.' },
  { id: 'col_pk_sa', name: 'Pakistan and South Asia', description: 'South Asian connectivity, Indus hydrology, and CPEC analysis.' },
  { id: 'col_econ', name: 'Global Economy', description: 'Central banks, reserve currencies, trade, and energy transitions.' },
];

const DEFAULT_CHANNELS: NotificationChannel[] = [
  'breaking',
  'geopolitics',
  'daily-brief',
  'favorite-topics',
  'saved-updates',
  'weekly-summary',
];

function createDayKey(ms = Date.now()): string {
  return new Date(ms).toISOString().slice(0, 10);
}

function createDefaultProfile(user?: User | null): UserProfile {
  const email = user?.email ?? '';
  const fallbackName = user?.displayName || (email ? email.split('@')[0] : 'Global Reader');
  const cleanUsername = fallbackName.toLowerCase().replace(/[^a-z0-9_]/g, '').slice(0, 24) || 'globalreader';
  return {
    displayName: fallbackName.slice(0, 80),
    fullName: fallbackName.slice(0, 100),
    username: cleanUsername,
    email,
    photoDataUrl: user?.photoURL ?? '',
    bio: 'Exploring international affairs, geopolitics, modern history, and global economic transitions.',
    country: 'Pakistan',
    language: 'en',
    visibility: 'private',
    theme: 'light',
    readingDensity: 'comfortable',
    fontSize: 'md',
    emailNotifications: false,
    preferredRegions: ['Global', 'South Asia', 'Middle East'],
    preferredTopics: ['Geopolitics', 'International Relations', 'Global Economy'],
    preferredCountries: ['Pakistan', 'China', 'United States'],
    notificationChannels: DEFAULT_CHANNELS,
    completedBriefIds: [],
    registeredAtMs: Date.now(),
  };
}

function createDefaultNotifications(): UserNotification[] {
  const now = Date.now();
  return [
    {
      id: 'notif_welcome_brief',
      channel: 'daily-brief',
      title: 'Today’s Daily Knowledge Brief is Ready',
      body: 'Five 1-minute briefings on maritime chokepoints, Track-II diplomacy, and EUV semiconductor chains.',
      targetPage: 'learning',
      read: false,
      createdAtMs: now - 3600_000,
    },
    {
      id: 'notif_geo_corridors',
      channel: 'geopolitics',
      title: 'Featured Explainer: US–China Strategic Competition',
      body: 'Explore the updated 9-section geopolitical dossier and interactive 3D globe coordinates.',
      targetPage: 'geopolitics',
      read: false,
      createdAtMs: now - 7200_000,
    },
    {
      id: 'notif_weekly_digest',
      channel: 'weekly-summary',
      title: 'Personal Library Initialized',
      body: 'Five curated research collections are ready for your saved briefings and essays.',
      targetPage: 'library',
      read: true,
      createdAtMs: now - 86400_000,
    },
  ];
}

function createDefaultState(user?: User | null): AppPersistedState {
  const now = Date.now();
  return {
    profile: createDefaultProfile(user),
    collections: DEFAULT_COLLECTION_DEFS.map((c, idx) => ({
      id: c.id,
      name: c.name,
      description: c.description,
      createdAtMs: now - (5 - idx) * 1000,
    })),
    libraryItems: [],
    readingHistory: [],
    quizAttempts: [],
    notifications: createDefaultNotifications(),
    activities: [],
  };
}

function loadLocalState(): AppPersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState(null);
    const parsed = JSON.parse(raw) as Partial<AppPersistedState>;
    const defaults = createDefaultState(null);
    return {
      profile: { ...defaults.profile, ...(parsed.profile || {}) },
      collections: Array.isArray(parsed.collections) && parsed.collections.length > 0 ? parsed.collections : defaults.collections,
      libraryItems: Array.isArray(parsed.libraryItems) ? parsed.libraryItems : [],
      readingHistory: Array.isArray(parsed.readingHistory) ? parsed.readingHistory : [],
      quizAttempts: Array.isArray(parsed.quizAttempts) ? parsed.quizAttempts : [],
      notifications: Array.isArray(parsed.notifications) ? parsed.notifications : defaults.notifications,
      activities: Array.isArray(parsed.activities) ? parsed.activities : [],
    };
  } catch {
    return createDefaultState(null);
  }
}

function toMillis(val: unknown, fallback = Date.now()): number {
  if (val instanceof Timestamp) return val.toMillis();
  if (typeof val === 'number') return val;
  if (val && typeof val === 'object' && 'toMillis' in val && typeof (val as { toMillis: () => number }).toMillis === 'function') {
    return (val as { toMillis: () => number }).toMillis();
  }
  return fallback;
}

function mapFirebaseAuthError(err: unknown): string {
  const code = (err as { code?: string })?.code || '';
  switch (code) {
    case 'auth/operation-not-allowed':
      return 'Email/Password sign-in is not yet enabled in the Firebase Console for this project. Use Google Sign-In now, or enable Email/Password under Firebase Authentication > Sign-in method.';
    case 'auth/email-already-in-use':
      return 'An account with this email address already exists. Try signing in instead.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/weak-password':
      return 'Please choose a stronger password (at least 8 characters with letters and numbers).';
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'The email or password entered did not match our records.';
    case 'auth/user-not-found':
      return 'No account found with that email address.';
    case 'auth/too-many-requests':
      return 'Too many attempts detected. Please wait a moment before trying again.';
    case 'auth/requires-recent-login':
      return 'For security, please verify your current password or sign in again before completing this sensitive change.';
    case 'auth/popup-closed-by-user':
      return 'Sign-in window was closed before completion.';
    default:
      return err instanceof Error ? err.message : 'Authentication request could not be completed.';
  }
}

export interface SelectionTargets {
  newsId: string | null;
  geoId: string | null;
  historyId: string | null;
  countryId: string | null;
  essayId: string | null;
}

interface AppContextValue {
  user: User | null;
  authReady: boolean;
  isCloudSynced: boolean;
  state: AppPersistedState;
  activePage: PageId;
  setActivePage: (page: PageId) => void;
  selections: SelectionTargets;
  navigateWithSelection: (page: PageId, target?: Partial<SelectionTargets>) => void;
  clearSelections: () => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;

  // Live + Curated News
  allNews: NewsArticle[];
  liveAvailable: boolean;
  newsLoading: boolean;
  newsFetchedAt: string | null;
  refreshLiveNews: () => Promise<void>;

  // Auth Actions
  signInWithGoogle: () => Promise<{ ok: boolean; error?: string }>;
  registerWithEmail: (params: { fullName: string; username: string; email: string; password: string }) => Promise<{ ok: boolean; error?: string; needsVerification?: boolean }>;
  loginWithEmail: (params: { email: string; password: string; rememberMe: boolean }) => Promise<{ ok: boolean; error?: string; needsVerification?: boolean }>;
  sendResetEmail: (email: string) => Promise<{ ok: boolean; error?: string }>;
  resendVerification: () => Promise<{ ok: boolean; error?: string }>;
  refreshVerification: () => Promise<boolean>;
  updateUserPassword: (currentPassword: string, newPassword: string) => Promise<{ ok: boolean; error?: string }>;
  requestEmailChange: (newEmail: string, currentPassword: string) => Promise<{ ok: boolean; error?: string }>;
  deleteUserAccount: (currentPassword?: string) => Promise<{ ok: boolean; error?: string }>;
  signOutUser: () => Promise<void>;

  // Profile & Preferences Actions
  updateUserProfileDetails: (patch: {
    displayName: string;
    fullName: string;
    username: string;
    bio: string;
    country: string;
    language: LanguageCode;
    visibility: ProfileVisibility;
    photoDataUrl: string;
  }) => Promise<void>;
  updatePreferences: (patch: {
    theme?: ThemePreference;
    readingDensity?: ReadingDensity;
    fontSize?: FontSizeOption;
    language?: LanguageCode;
    preferredRegions?: string[];
    preferredTopics?: string[];
    preferredCountries?: string[];
  }) => Promise<void>;
  updateNotificationPrefs: (emailNotifications: boolean, channels: NotificationChannel[]) => Promise<void>;
  markBriefCompleted: (briefId: string) => Promise<void>;

  // Library, History, Quiz, Notifications
  createCollection: (name: string, description: string) => Promise<void>;
  saveLibraryItem: (item: {
    itemId: string;
    itemType: LibraryItemType;
    title: string;
    category: string;
    region: string;
    collectionName?: string;
    progressPct?: number;
  }) => Promise<void>;
  moveLibraryItem: (itemId: string, collectionName: string) => Promise<void>;
  removeLibraryItem: (itemId: string) => Promise<void>;
  recordReadingProgress: (item: {
    itemId: string;
    itemType: LibraryItemType;
    title: string;
    category: string;
    progressPct: number;
  }) => Promise<void>;
  recordQuizAttempt: (attempt: {
    mode: QuizAttempt['mode'];
    category: string;
    score: number;
    totalQuestions: number;
  }) => Promise<void>;
  logActivity: (type: ActivityLog['type'], title: string, detail: string) => Promise<void>;
  markNotificationRead: (notifId: string) => Promise<void>;
  markAllNotificationsRead: () => Promise<void>;
  clearAllNotifications: () => Promise<void>;
  exportPersonalData: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [state, setState] = useState<AppPersistedState>(() => loadLocalState());
  const [activePage, setActivePage] = useState<PageId>('dashboard');
  const [selections, setSelections] = useState<SelectionTargets>({
    newsId: null,
    geoId: null,
    historyId: null,
    countryId: null,
    essayId: null,
  });
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const [liveNews, setLiveNews] = useState<NewsArticle[]>([]);
  const [liveAvailable, setLiveAvailable] = useState(false);
  const [newsLoading, setNewsLoading] = useState(false);
  const [newsFetchedAt, setNewsFetchedAt] = useState<string | null>(null);

  const isCloudSynced = Boolean(isFirebaseConfigured && db && authReady && user && user.emailVerified);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMessage(null), 4000);
  }, []);

  // Persist local state fallback
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota warnings
    }
  }, [state]);

  // Apply theme & font-size classes globally
  useEffect(() => {
    const root = document.documentElement;
    const applyTheme = () => {
      const pref = state.profile.theme;
      const dark =
        pref === 'dark' ||
        (pref === 'system' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
      root.classList.toggle('dark', dark);
    };
    applyTheme();
    const media = window.matchMedia?.('(prefers-color-scheme: dark)');
    const listener = () => {
      if (state.profile.theme === 'system') applyTheme();
    };
    media?.addEventListener?.('change', listener);
    return () => media?.removeEventListener?.('change', listener);
  }, [state.profile.theme]);

  useEffect(() => {
    const root = document.documentElement;
    if (state.profile.fontSize === 'sm') root.style.fontSize = '14.5px';
    else if (state.profile.fontSize === 'lg') root.style.fontSize = '17.5px';
    else root.style.fontSize = '16px';
  }, [state.profile.fontSize]);

  // Fetch live international RSS aggregator from backend
  const refreshLiveNews = useCallback(async () => {
    setNewsLoading(true);
    try {
      const res = await fetch('/api/news');
      if (!res.ok) throw new Error('RSS route unavailable');
      const data = (await res.json()) as {
        liveAvailable: boolean;
        fetchedAt: string;
        items: {
          id: string;
          headline: string;
          summary: string;
          source: string;
          region: string;
          category: string;
          publishedAt: string;
          sourceUrl: string;
        }[];
      };
      if (data.liveAvailable && Array.isArray(data.items) && data.items.length > 0) {
        const mapped: NewsArticle[] = data.items.map((item) => ({
          id: item.id,
          headline: item.headline,
          plateStyle:
            item.region === 'Middle East'
              ? 'maritime'
              : item.category === 'Diplomacy'
              ? 'diplomacy'
              : 'globe',
          publishedAt: item.publishedAt,
          source: item.source,
          country: item.region,
          region: item.region,
          category: (item.category as NewsCategory) || 'World',
          summary: item.summary,
          keyDevelopments: [
            `Reported directly by ${item.source} (${new Date(item.publishedAt).toUTCString()}).`,
            'Use the original source link below to read the full verified wire dispatch.',
          ],
          backgroundContext:
            'Live dispatch retrieved via INSIGHT’s verified public RSS aggregator. Explore related geopolitical dossiers for deeper historical background.',
          whyItMatters:
            'Live international reporting connects breaking headlines with structural regional trends.',
          relatedIds: ['brief-red-sea-corridors', 'brief-diplomacy-multilateral-reform'],
          sourceUrl: item.sourceUrl,
          isLive: true,
        }));
        setLiveNews(mapped);
        setLiveAvailable(true);
      } else {
        setLiveAvailable(false);
      }
      setNewsFetchedAt(data.fetchedAt || new Date().toISOString());
    } catch {
      setLiveAvailable(false);
    } finally {
      setNewsLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshLiveNews();
  }, [refreshLiveNews]);

  const allNews = useMemo(() => {
    return [...liveNews, ...CURATED_NEWS_BRIEFS];
  }, [liveNews]);

  // Listen to Firebase Auth state
  useEffect(() => {
    if (!auth) {
      setAuthReady(true);
      return;
    }
    const unsub = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setAuthReady(true);
      if (firebaseUser) {
        setState((prev) => ({
          ...prev,
          profile: {
            ...prev.profile,
            email: firebaseUser.email || prev.profile.email,
            displayName: prev.profile.displayName || firebaseUser.displayName || 'Global Reader',
          },
        }));
      }
    });
    return () => unsub();
  }, []);

  // Bootstrap Firestore user doc & subscribe to real-time subcollections ONLY when verified
  useEffect(() => {
    if (!isFirebaseConfigured || !db || !authReady || !user || !user.emailVerified) return;

    const firestore = db;
    let cancelled = false;
    const userDocRef = doc(firestore, 'users', user.uid);

    const bootstrapAndListen = async () => {
      try {
        const snap = await getDoc(userDocRef);
        const existingData = snap.exists() ? snap.data() : null;
        const isV2Schema =
          existingData &&
          typeof existingData.fullName === 'string' &&
          Array.isArray(existingData.preferredRegions) &&
          Array.isArray(existingData.notificationChannels) &&
          Array.isArray(existingData.completedBriefIds);

        if (!snap.exists() || !isV2Schema) {
          if (snap.exists()) {
            await deleteDoc(userDocRef);
          }
          const def = createDefaultProfile(user);
          await setDoc(userDocRef, {
            uid: user.uid,
            displayName:
              typeof existingData?.displayName === 'string' && existingData.displayName.length > 0
                ? existingData.displayName.slice(0, 80)
                : def.displayName,
            fullName: def.fullName,
            username: def.username,
            email: def.email,
            photoDataUrl: def.photoDataUrl.slice(0, 130000),
            bio: def.bio,
            country: def.country,
            language: def.language,
            visibility: def.visibility,
            theme: def.theme,
            readingDensity: def.readingDensity,
            fontSize: def.fontSize,
            emailNotifications: def.emailNotifications,
            preferredRegions: def.preferredRegions,
            preferredTopics: def.preferredTopics,
            preferredCountries: def.preferredCountries,
            notificationChannels: def.notificationChannels,
            completedBriefIds: def.completedBriefIds,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });

          const existingCols = await getDocs(
            query(collection(firestore, 'users', user.uid, 'collections'), where('uid', '==', user.uid))
          );
          if (existingCols.empty) {
            const batch = writeBatch(firestore);
            DEFAULT_COLLECTION_DEFS.forEach((colDef) => {
              batch.set(doc(firestore, 'users', user.uid, 'collections', colDef.id), {
                uid: user.uid,
                name: colDef.name,
                description: colDef.description,
                createdAt: serverTimestamp(),
              });
            });
            createDefaultNotifications().forEach((n) => {
              batch.set(doc(firestore, 'users', user.uid, 'notifications', n.id), {
                uid: user.uid,
                channel: n.channel,
                title: n.title,
                body: n.body,
                targetPage: n.targetPage,
                read: n.read,
                createdAt: serverTimestamp(),
              });
            });
            await batch.commit();
          }
        }
      } catch (error) {
        if (!cancelled) handleFirestoreError(error, OperationType.WRITE, `users/${user.uid}`);
      }
    };

    void bootstrapAndListen();

    const unsubProfile = onSnapshot(
      userDocRef,
      (docSnap) => {
        if (!docSnap.exists()) return;
        const d = docSnap.data();
        setState((prev) => ({
          ...prev,
          profile: {
            displayName: typeof d.displayName === 'string' ? d.displayName : prev.profile.displayName,
            fullName: typeof d.fullName === 'string' ? d.fullName : prev.profile.fullName,
            username: typeof d.username === 'string' ? d.username : prev.profile.username,
            email: typeof d.email === 'string' ? d.email : user.email || prev.profile.email,
            photoDataUrl: typeof d.photoDataUrl === 'string' ? d.photoDataUrl : '',
            bio: typeof d.bio === 'string' ? d.bio : prev.profile.bio,
            country: typeof d.country === 'string' ? d.country : prev.profile.country,
            language: d.language === 'ur' ? 'ur' : 'en',
            visibility: d.visibility === 'public' ? 'public' : 'private',
            theme: d.theme === 'dark' || d.theme === 'system' ? d.theme : 'light',
            readingDensity: d.readingDensity === 'compact' ? 'compact' : 'comfortable',
            fontSize: d.fontSize === 'sm' || d.fontSize === 'lg' ? d.fontSize : 'md',
            emailNotifications: Boolean(d.emailNotifications),
            preferredRegions: Array.isArray(d.preferredRegions) ? d.preferredRegions : prev.profile.preferredRegions,
            preferredTopics: Array.isArray(d.preferredTopics) ? d.preferredTopics : prev.profile.preferredTopics,
            preferredCountries: Array.isArray(d.preferredCountries) ? d.preferredCountries : prev.profile.preferredCountries,
            notificationChannels: Array.isArray(d.notificationChannels)
              ? d.notificationChannels
              : prev.profile.notificationChannels,
            completedBriefIds: Array.isArray(d.completedBriefIds) ? d.completedBriefIds : prev.profile.completedBriefIds,
            registeredAtMs: toMillis(d.createdAt, prev.profile.registeredAtMs),
          },
        }));
      },
      (err) => handleFirestoreError(err, OperationType.GET, `users/${user.uid}`)
    );

    const unsubCols = onSnapshot(
      query(collection(firestore, 'users', user.uid, 'collections'), where('uid', '==', user.uid)),
      (snap) => {
        const items: LibraryCollection[] = snap.docs
          .map((docItem) => {
            const d = docItem.data();
            return {
              id: docItem.id,
              name: String(d.name || 'Saved'),
              description: String(d.description || ''),
              createdAtMs: toMillis(d.createdAt),
            };
          })
          .sort((a, b) => a.createdAtMs - b.createdAtMs);
        if (items.length > 0) setState((prev) => ({ ...prev, collections: items }));
      },
      (err) => handleFirestoreError(err, OperationType.LIST, `users/${user.uid}/collections`)
    );

    const unsubLib = onSnapshot(
      query(collection(firestore, 'users', user.uid, 'libraryItems'), where('uid', '==', user.uid)),
      (snap) => {
        const items: LibraryItem[] = snap.docs
          .map((docItem) => {
            const d = docItem.data();
            return {
              id: docItem.id,
              itemId: String(d.itemId),
              itemType: d.itemType as LibraryItemType,
              title: String(d.title),
              category: String(d.category),
              region: String(d.region),
              collectionName: String(d.collectionName),
              progressPct: Number(d.progressPct || 0),
              createdAtMs: toMillis(d.createdAt),
              updatedAtMs: toMillis(d.updatedAt),
            };
          })
          .sort((a, b) => b.updatedAtMs - a.updatedAtMs);
        setState((prev) => ({ ...prev, libraryItems: items }));
      },
      (err) => handleFirestoreError(err, OperationType.LIST, `users/${user.uid}/libraryItems`)
    );

    const unsubHistory = onSnapshot(
      query(collection(firestore, 'users', user.uid, 'readingHistory'), where('uid', '==', user.uid)),
      (snap) => {
        const items: ReadingHistoryItem[] = snap.docs
          .map((docItem) => {
            const d = docItem.data();
            return {
              id: docItem.id,
              itemId: String(d.itemId),
              itemType: d.itemType as LibraryItemType,
              title: String(d.title),
              category: String(d.category),
              progressPct: Number(d.progressPct || 0),
              updatedAtMs: toMillis(d.updatedAt),
            };
          })
          .sort((a, b) => b.updatedAtMs - a.updatedAtMs);
        setState((prev) => ({ ...prev, readingHistory: items }));
      },
      (err) => handleFirestoreError(err, OperationType.LIST, `users/${user.uid}/readingHistory`)
    );

    const unsubQuizzes = onSnapshot(
      query(collection(firestore, 'users', user.uid, 'quizAttempts'), where('uid', '==', user.uid)),
      (snap) => {
        const items: QuizAttempt[] = snap.docs
          .map((docItem) => {
            const d = docItem.data();
            return {
              id: docItem.id,
              mode: d.mode as QuizAttempt['mode'],
              category: String(d.category),
              score: Number(d.score || 0),
              totalQuestions: Number(d.totalQuestions || 1),
              percentage: Number(d.percentage || 0),
              createdAtMs: toMillis(d.createdAt),
            };
          })
          .sort((a, b) => b.createdAtMs - a.createdAtMs);
        setState((prev) => ({ ...prev, quizAttempts: items }));
      },
      (err) => handleFirestoreError(err, OperationType.LIST, `users/${user.uid}/quizAttempts`)
    );

    const unsubNotifs = onSnapshot(
      query(collection(firestore, 'users', user.uid, 'notifications'), where('uid', '==', user.uid)),
      (snap) => {
        const items: UserNotification[] = snap.docs
          .map((docItem) => {
            const d = docItem.data();
            return {
              id: docItem.id,
              channel: d.channel as NotificationChannel,
              title: String(d.title),
              body: String(d.body),
              targetPage: d.targetPage as PageId,
              read: Boolean(d.read),
              createdAtMs: toMillis(d.createdAt),
            };
          })
          .sort((a, b) => b.createdAtMs - a.createdAtMs);
        setState((prev) => ({ ...prev, notifications: items }));
      },
      (err) => handleFirestoreError(err, OperationType.LIST, `users/${user.uid}/notifications`)
    );

    const unsubAct = onSnapshot(
      query(collection(firestore, 'users', user.uid, 'activities'), where('uid', '==', user.uid)),
      (snap) => {
        const items: ActivityLog[] = snap.docs
          .map((docItem) => {
            const d = docItem.data();
            return {
              id: docItem.id,
              type: d.type as ActivityLog['type'],
              title: String(d.title),
              detail: String(d.detail),
              dayKey: String(d.dayKey),
              createdAtMs: toMillis(d.createdAt),
            };
          })
          .sort((a, b) => b.createdAtMs - a.createdAtMs);
        setState((prev) => ({ ...prev, activities: items }));
      },
      (err) => handleFirestoreError(err, OperationType.LIST, `users/${user.uid}/activities`)
    );

    return () => {
      cancelled = true;
      unsubProfile();
      unsubCols();
      unsubLib();
      unsubHistory();
      unsubQuizzes();
      unsubNotifs();
      unsubAct();
    };
  }, [authReady, user, user?.emailVerified]);

  const navigateWithSelection = useCallback((page: PageId, target?: Partial<SelectionTargets>) => {
    setSelections({
      newsId: target?.newsId ?? null,
      geoId: target?.geoId ?? null,
      historyId: target?.historyId ?? null,
      countryId: target?.countryId ?? null,
      essayId: target?.essayId ?? null,
    });
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const clearSelections = useCallback(() => {
    setSelections({ newsId: null, geoId: null, historyId: null, countryId: null, essayId: null });
  }, []);

  // Auth methods
  const signInWithGoogle = useCallback(async () => {
    if (!auth || !googleProvider) {
      return { ok: false, error: 'Firebase authentication is not configured in this environment yet.' };
    }
    try {
      await setPersistence(auth, browserLocalPersistence);
      await signInWithPopup(auth, googleProvider);
      showToast('Signed in with Google. Your research library is synced.');
      return { ok: true };
    } catch (err) {
      return { ok: false, error: mapFirebaseAuthError(err) };
    }
  }, [showToast]);

  const registerWithEmail = useCallback(
    async ({ fullName, username, email, password }: { fullName: string; username: string; email: string; password: string }) => {
      if (!auth) {
        return { ok: false, error: 'Firebase authentication is not configured in this environment yet.' };
      }
      try {
        await setPersistence(auth, browserLocalPersistence);
        const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
        await updateProfile(cred.user, { displayName: fullName.trim().slice(0, 80) });
        await sendEmailVerification(cred.user);
        const cleanUser = username.trim().toLowerCase().replace(/[^a-z0-9_]/g, '').slice(0, 30) || 'reader';
        setState((prev) => ({
          ...prev,
          profile: {
            ...prev.profile,
            fullName: fullName.trim().slice(0, 100),
            displayName: fullName.trim().slice(0, 80),
            username: cleanUser,
            email: email.trim(),
          },
        }));
        showToast('Account created! Check your inbox to verify your email for cloud sync.');
        return { ok: true, needsVerification: true };
      } catch (err) {
        return { ok: false, error: mapFirebaseAuthError(err) };
      }
    },
    [showToast]
  );

  const loginWithEmail = useCallback(
    async ({ email, password, rememberMe }: { email: string; password: string; rememberMe: boolean }) => {
      if (!auth) {
        return { ok: false, error: 'Firebase authentication is not configured in this environment yet.' };
      }
      try {
        await setPersistence(auth, rememberMe ? browserLocalPersistence : browserSessionPersistence);
        const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
        if (!cred.user.emailVerified) {
          showToast('Signed in. Please verify your email address to enable cloud sync.');
          return { ok: true, needsVerification: true };
        }
        showToast('Welcome back to INSIGHT.');
        return { ok: true, needsVerification: false };
      } catch (err) {
        return { ok: false, error: mapFirebaseAuthError(err) };
      }
    },
    [showToast]
  );

  const sendResetEmail = useCallback(async (email: string) => {
    if (!auth) {
      return { ok: false, error: 'Firebase authentication is not configured in this environment yet.' };
    }
    try {
      await sendPasswordResetEmail(auth, email.trim());
      return { ok: true };
    } catch (err) {
      return { ok: false, error: mapFirebaseAuthError(err) };
    }
  }, []);

  const resendVerification = useCallback(async () => {
    if (!auth?.currentUser) return { ok: false, error: 'Please sign in first.' };
    try {
      await sendEmailVerification(auth.currentUser);
      showToast('Verification email sent.');
      return { ok: true };
    } catch (err) {
      return { ok: false, error: mapFirebaseAuthError(err) };
    }
  }, [showToast]);

  const refreshVerification = useCallback(async () => {
    if (!auth?.currentUser) return false;
    await auth.currentUser.reload();
    const updated = auth.currentUser;
    setUser(updated);
    if (updated.emailVerified) {
      showToast('Email verified! Cloud synchronization is now active.');
    } else {
      showToast('Email is still awaiting verification.');
    }
    return updated.emailVerified;
  }, [showToast]);

  const updateUserPassword = useCallback(
    async (currentPassword: string, newPassword: string) => {
      const current = auth?.currentUser;
      if (!current || !current.email) {
        return { ok: false, error: 'Password changes apply to email/password accounts.' };
      }
      try {
        const cred = EmailAuthProvider.credential(current.email, currentPassword);
        await reauthenticateWithCredential(current, cred);
        await updatePassword(current, newPassword);
        showToast('Password updated successfully.');
        return { ok: true };
      } catch (err) {
        return { ok: false, error: mapFirebaseAuthError(err) };
      }
    },
    [showToast]
  );

  const requestEmailChange = useCallback(
    async (newEmail: string, currentPassword: string) => {
      const current = auth?.currentUser;
      if (!current || !current.email) {
        return { ok: false, error: 'Please sign in with your account first.' };
      }
      try {
        if (currentPassword) {
          const cred = EmailAuthProvider.credential(current.email, currentPassword);
          await reauthenticateWithCredential(current, cred);
        }
        await verifyBeforeUpdateEmail(current, newEmail.trim());
        showToast(`Verification sent to ${newEmail.trim()}. Confirm it to complete the update.`);
        return { ok: true };
      } catch (err) {
        return { ok: false, error: mapFirebaseAuthError(err) };
      }
    },
    [showToast]
  );

  const deleteUserAccount = useCallback(
    async (currentPassword?: string) => {
      const current = auth?.currentUser;
      if (!current) return { ok: false, error: 'No signed-in account found.' };
      try {
        if (currentPassword && current.email) {
          const cred = EmailAuthProvider.credential(current.email, currentPassword);
          await reauthenticateWithCredential(current, cred);
        }
        if (current.emailVerified && db) {
          const subNames = ['collections', 'libraryItems', 'readingHistory', 'quizAttempts', 'notifications', 'activities'];
          for (const sub of subNames) {
            const snap = await getDocs(
              query(collection(db, 'users', current.uid, sub), where('uid', '==', current.uid))
            );
            const batch = writeBatch(db);
            snap.docs.forEach((d) => batch.delete(d.ref));
            if (snap.docs.length > 0) await batch.commit();
          }
          await deleteDoc(doc(db, 'users', current.uid));
        }
        await deleteUser(current);
        localStorage.removeItem(STORAGE_KEY);
        setState(createDefaultState(null));
        setActivePage('dashboard');
        showToast('Your account and personal records have been permanently deleted.');
        return { ok: true };
      } catch (err) {
        return { ok: false, error: mapFirebaseAuthError(err) };
      }
    },
    [showToast]
  );

  const signOutUser = useCallback(async () => {
    if (auth) {
      await signOut(auth);
    }
    showToast('Signed out cleanly.');
    setActivePage('dashboard');
  }, [showToast]);

  // Activity helper
  const logActivity = useCallback(
    async (type: ActivityLog['type'], title: string, detail: string) => {
      const id = `act_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      const dayKey = createDayKey();
      const entry: ActivityLog = {
        id,
        type,
        title: title.slice(0, 180),
        detail: detail.slice(0, 240),
        dayKey,
        createdAtMs: Date.now(),
      };
      setState((prev) => ({ ...prev, activities: [entry, ...prev.activities].slice(0, 60) }));
      if (isCloudSynced && user && db) {
        try {
          await setDoc(doc(db, 'users', user.uid, 'activities', id), {
            uid: user.uid,
            type,
            title: entry.title,
            detail: entry.detail,
            dayKey,
            createdAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.CREATE, `users/${user.uid}/activities/${id}`);
        }
      }
    },
    [isCloudSynced, user]
  );

  // Profile & Preferences
  const updateUserProfileDetails = useCallback(
    async (patch: {
      displayName: string;
      fullName: string;
      username: string;
      bio: string;
      country: string;
      language: LanguageCode;
      visibility: ProfileVisibility;
      photoDataUrl: string;
    }) => {
      const clean = {
        displayName: patch.displayName.trim().slice(0, 80) || 'Global Reader',
        fullName: patch.fullName.trim().slice(0, 100) || 'Global Reader',
        username: patch.username.trim().toLowerCase().replace(/[^a-z0-9_]/g, '').slice(0, 50) || 'reader',
        bio: patch.bio.trim().slice(0, 400),
        country: patch.country.trim().slice(0, 80) || 'Global',
        language: patch.language,
        visibility: patch.visibility,
        photoDataUrl: patch.photoDataUrl.slice(0, 138000),
      };
      setState((prev) => ({ ...prev, profile: { ...prev.profile, ...clean } }));
      if (isCloudSynced && user && db) {
        try {
          await updateDoc(doc(db, 'users', user.uid), {
            ...clean,
            email: user.email || state.profile.email,
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.UPDATE, `users/${user.uid}`);
        }
      }
      await logActivity('profile', 'Updated Researcher Profile', `${clean.displayName} (@${clean.username})`);
      showToast('Profile details saved.');
    },
    [isCloudSynced, logActivity, showToast, state.profile.email, user]
  );

  const updatePreferences = useCallback(
    async (patch: {
      theme?: ThemePreference;
      readingDensity?: ReadingDensity;
      fontSize?: FontSizeOption;
      language?: LanguageCode;
      preferredRegions?: string[];
      preferredTopics?: string[];
      preferredCountries?: string[];
    }) => {
      setState((prev) => ({ ...prev, profile: { ...prev.profile, ...patch } }));
      if (isCloudSynced && user && db) {
        try {
          await updateDoc(doc(db, 'users', user.uid), {
            ...patch,
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.UPDATE, `users/${user.uid}`);
        }
      }
    },
    [isCloudSynced, user]
  );

  const updateNotificationPrefs = useCallback(
    async (emailNotifications: boolean, channels: NotificationChannel[]) => {
      setState((prev) => ({
        ...prev,
        profile: { ...prev.profile, emailNotifications, notificationChannels: channels },
      }));
      if (isCloudSynced && user && db) {
        try {
          await updateDoc(doc(db, 'users', user.uid), {
            emailNotifications,
            notificationChannels: channels,
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.UPDATE, `users/${user.uid}`);
        }
      }
      showToast('Notification settings updated.');
    },
    [isCloudSynced, showToast, user]
  );

  const markBriefCompleted = useCallback(
    async (briefId: string) => {
      const next = Array.from(new Set([...state.profile.completedBriefIds, briefId])).slice(0, 100);
      setState((prev) => ({ ...prev, profile: { ...prev.profile, completedBriefIds: next } }));
      if (isCloudSynced && user && db) {
        try {
          await updateDoc(doc(db, 'users', user.uid), {
            completedBriefIds: next,
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.UPDATE, `users/${user.uid}`);
        }
      }
      await logActivity('brief', 'Completed Daily Knowledge Brief item', briefId);
    },
    [isCloudSynced, logActivity, state.profile.completedBriefIds, user]
  );

  // Library & Collections
  const createCollection = useCallback(
    async (name: string, description: string) => {
      const cleanName = name.trim().slice(0, 80);
      if (!cleanName) return;
      const id = `col_${Date.now()}`;
      const newCol: LibraryCollection = {
        id,
        name: cleanName,
        description: description.trim().slice(0, 240),
        createdAtMs: Date.now(),
      };
      setState((prev) => ({ ...prev, collections: [...prev.collections, newCol] }));
      if (isCloudSynced && user && db) {
        try {
          await setDoc(doc(db, 'users', user.uid, 'collections', id), {
            uid: user.uid,
            name: newCol.name,
            description: newCol.description,
            createdAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.CREATE, `users/${user.uid}/collections/${id}`);
        }
      }
      showToast(`Collection "${cleanName}" created.`);
    },
    [isCloudSynced, showToast, user]
  );

  const saveLibraryItem = useCallback(
    async (item: {
      itemId: string;
      itemType: LibraryItemType;
      title: string;
      category: string;
      region: string;
      collectionName?: string;
      progressPct?: number;
    }) => {
      const safeDocId = item.itemId.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 120);
      const collectionName = item.collectionName || state.collections[0]?.name || 'International Relations';
      const now = Date.now();
      const existing = state.libraryItems.find((x) => x.itemId === safeDocId);
      const nextItem: LibraryItem = {
        id: safeDocId,
        itemId: safeDocId,
        itemType: item.itemType,
        title: item.title.slice(0, 220),
        category: item.category.slice(0, 80),
        region: item.region.slice(0, 80),
        collectionName: collectionName.slice(0, 80),
        progressPct: Math.max(0, Math.min(100, Math.round(item.progressPct ?? existing?.progressPct ?? 15))),
        createdAtMs: existing?.createdAtMs ?? now,
        updatedAtMs: now,
      };
      setState((prev) => ({
        ...prev,
        libraryItems: [nextItem, ...prev.libraryItems.filter((x) => x.itemId !== safeDocId)],
      }));
      if (isCloudSynced && user && db) {
        try {
          const ref = doc(db, 'users', user.uid, 'libraryItems', safeDocId);
          const snap = await getDoc(ref);
          if (snap.exists()) {
            await updateDoc(ref, {
              collectionName: nextItem.collectionName,
              progressPct: nextItem.progressPct,
              updatedAt: serverTimestamp(),
            });
          } else {
            await setDoc(ref, {
              uid: user.uid,
              itemId: safeDocId,
              itemType: nextItem.itemType,
              title: nextItem.title,
              category: nextItem.category,
              region: nextItem.region,
              collectionName: nextItem.collectionName,
              progressPct: nextItem.progressPct,
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
          }
        } catch (err) {
          handleFirestoreError(err, OperationType.WRITE, `users/${user.uid}/libraryItems/${safeDocId}`);
        }
      }
      await logActivity('bookmark', `Saved to ${collectionName}`, nextItem.title);
      showToast(`Saved to "${collectionName}".`);
    },
    [isCloudSynced, logActivity, showToast, state.collections, state.libraryItems, user]
  );

  const moveLibraryItem = useCallback(
    async (itemId: string, collectionName: string) => {
      const safeDocId = itemId.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 120);
      setState((prev) => ({
        ...prev,
        libraryItems: prev.libraryItems.map((x) =>
          x.itemId === safeDocId ? { ...x, collectionName, updatedAtMs: Date.now() } : x
        ),
      }));
      if (isCloudSynced && user && db) {
        try {
          await updateDoc(doc(db, 'users', user.uid, 'libraryItems', safeDocId), {
            collectionName,
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.UPDATE, `users/${user.uid}/libraryItems/${safeDocId}`);
        }
      }
      showToast(`Moved to "${collectionName}".`);
    },
    [isCloudSynced, showToast, user]
  );

  const removeLibraryItem = useCallback(
    async (itemId: string) => {
      const safeDocId = itemId.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 120);
      setState((prev) => ({
        ...prev,
        libraryItems: prev.libraryItems.filter((x) => x.itemId !== safeDocId),
      }));
      if (isCloudSynced && user && db) {
        try {
          await deleteDoc(doc(db, 'users', user.uid, 'libraryItems', safeDocId));
        } catch (err) {
          handleFirestoreError(err, OperationType.DELETE, `users/${user.uid}/libraryItems/${safeDocId}`);
        }
      }
      showToast('Removed from your library.');
    },
    [isCloudSynced, showToast, user]
  );

  const recordReadingProgress = useCallback(
    async (item: {
      itemId: string;
      itemType: LibraryItemType;
      title: string;
      category: string;
      progressPct: number;
    }) => {
      const safeDocId = item.itemId.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 120);
      const pct = Math.max(0, Math.min(100, Math.round(item.progressPct)));
      const now = Date.now();
      const existing = state.readingHistory.find((x) => x.itemId === safeDocId);
      const entry: ReadingHistoryItem = {
        id: safeDocId,
        itemId: safeDocId,
        itemType: item.itemType,
        title: item.title.slice(0, 220),
        category: item.category.slice(0, 80),
        progressPct: Math.max(pct, existing?.progressPct ?? 0),
        updatedAtMs: now,
      };
      setState((prev) => ({
        ...prev,
        readingHistory: [entry, ...prev.readingHistory.filter((x) => x.itemId !== safeDocId)].slice(0, 50),
      }));
      if (isCloudSynced && user && db) {
        try {
          const ref = doc(db, 'users', user.uid, 'readingHistory', safeDocId);
          const snap = await getDoc(ref);
          if (snap.exists()) {
            await updateDoc(ref, { progressPct: entry.progressPct, updatedAt: serverTimestamp() });
          } else {
            await setDoc(ref, {
              uid: user.uid,
              itemId: safeDocId,
              itemType: entry.itemType,
              title: entry.title,
              category: entry.category,
              progressPct: entry.progressPct,
              updatedAt: serverTimestamp(),
            });
          }
        } catch (err) {
          handleFirestoreError(err, OperationType.WRITE, `users/${user.uid}/readingHistory/${safeDocId}`);
        }
      }
      if (!existing) {
        await logActivity('read', `Explored ${entry.category}`, entry.title);
      }
    },
    [isCloudSynced, logActivity, state.readingHistory, user]
  );

  const recordQuizAttempt = useCallback(
    async ({
      mode,
      category,
      score,
      totalQuestions,
    }: {
      mode: QuizAttempt['mode'];
      category: string;
      score: number;
      totalQuestions: number;
    }) => {
      const id = `quiz_${Date.now()}`;
      const pct = Math.round((score / Math.max(1, totalQuestions)) * 100);
      const attempt: QuizAttempt = {
        id,
        mode,
        category: category.slice(0, 80),
        score,
        totalQuestions,
        percentage: pct,
        createdAtMs: Date.now(),
      };
      setState((prev) => ({ ...prev, quizAttempts: [attempt, ...prev.quizAttempts].slice(0, 50) }));
      if (isCloudSynced && user && db) {
        try {
          await setDoc(doc(db, 'users', user.uid, 'quizAttempts', id), {
            uid: user.uid,
            mode,
            category: attempt.category,
            score,
            totalQuestions,
            percentage: pct,
            createdAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.CREATE, `users/${user.uid}/quizAttempts/${id}`);
        }
      }
      await logActivity('quiz', `Completed ${category}`, `Scored ${score}/${totalQuestions} (${pct}%)`);
    },
    [isCloudSynced, logActivity, user]
  );

  const markNotificationRead = useCallback(
    async (notifId: string) => {
      setState((prev) => ({
        ...prev,
        notifications: prev.notifications.map((n) => (n.id === notifId ? { ...n, read: true } : n)),
      }));
      if (isCloudSynced && user && db) {
        try {
          await updateDoc(doc(db, 'users', user.uid, 'notifications', notifId), { read: true });
        } catch (err) {
          handleFirestoreError(err, OperationType.UPDATE, `users/${user.uid}/notifications/${notifId}`);
        }
      }
    },
    [isCloudSynced, user]
  );

  const markAllNotificationsRead = useCallback(async () => {
    const unread = state.notifications.filter((n) => !n.read);
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
    if (isCloudSynced && user && db && unread.length > 0) {
      const firestore = db;
      try {
        const batch = writeBatch(firestore);
        unread.forEach((n) => batch.update(doc(firestore, 'users', user.uid, 'notifications', n.id), { read: true }));
        await batch.commit();
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `users/${user.uid}/notifications`);
      }
    }
  }, [isCloudSynced, state.notifications, user]);

  const clearAllNotifications = useCallback(async () => {
    const existing = state.notifications;
    setState((prev) => ({ ...prev, notifications: [] }));
    if (isCloudSynced && user && db && existing.length > 0) {
      const firestore = db;
      try {
        const batch = writeBatch(firestore);
        existing.forEach((n) => batch.delete(doc(firestore, 'users', user.uid, 'notifications', n.id)));
        await batch.commit();
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `users/${user.uid}/notifications`);
      }
    }
    showToast('Notifications cleared.');
  }, [isCloudSynced, showToast, state.notifications, user]);

  const exportPersonalData = useCallback(() => {
    const payload = {
      exportedAt: new Date().toISOString(),
      platform: 'INSIGHT — The World Explained',
      profile: state.profile,
      collections: state.collections,
      libraryItems: state.libraryItems,
      readingHistory: state.readingHistory,
      quizAttempts: state.quizAttempts,
      activities: state.activities,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `insight-research-export-${createDayKey()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Personal data exported as JSON.');
  }, [showToast, state]);

  const value: AppContextValue = {
    user,
    authReady,
    isCloudSynced,
    state,
    activePage,
    setActivePage,
    selections,
    navigateWithSelection,
    clearSelections,
    isSearchOpen,
    setIsSearchOpen,
    toastMessage,
    showToast,
    allNews,
    liveAvailable,
    newsLoading,
    newsFetchedAt,
    refreshLiveNews,
    signInWithGoogle,
    registerWithEmail,
    loginWithEmail,
    sendResetEmail,
    resendVerification,
    refreshVerification,
    updateUserPassword,
    requestEmailChange,
    deleteUserAccount,
    signOutUser,
    updateUserProfileDetails,
    updatePreferences,
    updateNotificationPrefs,
    markBriefCompleted,
    createCollection,
    saveLibraryItem,
    moveLibraryItem,
    removeLibraryItem,
    recordReadingProgress,
    recordQuizAttempt,
    logActivity,
    markNotificationRead,
    markAllNotificationsRead,
    clearAllNotifications,
    exportPersonalData,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}

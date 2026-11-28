export type PageId =
  | 'dashboard'
  | 'news'
  | 'geopolitics'
  | 'history'
  | 'countries'
  | 'economy'
  | 'thinktank'
  | 'learning'
  | 'ai'
  | 'library'
  | 'profile'
  | 'edit-profile'
  | 'preferences'
  | 'notifications'
  | 'account-settings'
  | 'auth'
  | 'privacy'
  | 'terms';

export type ThemePreference = 'light' | 'dark' | 'system';
export type LanguageCode = 'en' | 'ur';
export type ReadingDensity = 'compact' | 'comfortable';
export type FontSizeOption = 'sm' | 'md' | 'lg';
export type ProfileVisibility = 'public' | 'private';

export type NewsCategory =
  | 'World'
  | 'Politics'
  | 'International Relations'
  | 'Economy'
  | 'Technology'
  | 'Science'
  | 'Environment'
  | 'Security'
  | 'Diplomacy'
  | 'South Asia'
  | 'Middle East'
  | 'Europe'
  | 'Africa'
  | 'North America'
  | 'Latin America'
  | 'East Asia';

export interface NewsArticle {
  id: string;
  headline: string;
  imageUrl?: string;
  plateStyle?: 'diplomacy' | 'maritime' | 'economy' | 'history' | 'globe';
  publishedAt: string;
  source: string;
  country: string;
  region: string;
  category: NewsCategory;
  summary: string;
  keyDevelopments: string[];
  backgroundContext: string;
  whyItMatters: string;
  relatedIds: string[];
  sourceUrl: string;
  isLive?: boolean;
}

export interface GeopoliticsExplainer {
  id: string;
  title: string;
  region: string;
  category: string;
  summary: string;
  readTime: string;
  lat: number;
  lng: number;
  historicalBackground: string;
  stakeholders: { name: string; role: string }[];
  timeline: { year: string; event: string }[];
  politicalEconomicInterests: string[];
  strategicImportance: string;
  internationalReactions: string[];
  currentSituation: { datedLabel: string; summary: string };
  possibleFutures: string[];
  references: string[];
}

export type HistoryEra =
  | 'Ancient History'
  | 'Medieval History'
  | 'Modern History'
  | 'Contemporary History';

export interface HistoricalTopic {
  id: string;
  title: string;
  era: HistoryEra;
  periodLabel: string;
  startYear: number;
  region: string;
  summary: string;
  explanation: string[];
  timeline: { date: string; milestone: string }[];
  keyFigures: { name: string; role: string }[];
  territorialScope: string;
  causes: string[];
  consequences: string[];
  presentConnection: string;
  imageUrl?: string;
}

export interface CountryProfile {
  id: string;
  name: string;
  isoCode: string;
  flagSvgColors: [string, string, string?];
  flagLabel: string;
  capital: string;
  region: string;
  coordinatesLabel: string;
  lat: number;
  lng: number;
  population: string;
  populationMillions: number;
  languages: string[];
  governmentSystem: string;
  politicalStructure: string;
  leadershipNote: string;
  currency: string;
  gdpOverview: string;
  gdpTrillions: number;
  gdpPerCapitaUsd: number;
  dataYear: string;
  majorIndustries: string[];
  militaryOverview: string;
  foreignPolicy: string;
  alliances: string[];
  diplomaticRelations: string[];
  historicalBackground: string;
  geographicalImportance: string;
  challengesAndOpportunities: { challenges: string[]; opportunities: string[] };
}

export interface EconomyTopic {
  id: string;
  title: string;
  group: 'Macroeconomics' | 'Trade & Energy' | 'Global Institutions';
  summary: string;
  historicalStat: string;
  currentEstimate: string;
  analysis: string[];
  keyIndicators: { label: string; value: string; note: string }[];
}

export interface ThinkTankEssay {
  id: string;
  title: string;
  theme: string;
  readTime: string;
  authorDesk: string;
  publishedLabel: string;
  deck: string;
  pullQuote: string;
  sections: { heading: string; body: string }[];
  diagramTitle: string;
  diagramNodes: { step: string; detail: string }[];
  references: string[];
}

export interface LearningQuestion {
  id: string;
  category:
    | 'International News'
    | 'World Geography'
    | 'History'
    | 'Political Systems'
    | 'International Organizations'
    | 'Global Economics';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export type LibraryItemType = 'news' | 'geopolitics' | 'history' | 'country' | 'thinktank';

export interface LibraryCollection {
  id: string;
  name: string;
  description: string;
  createdAtMs: number;
}

export interface LibraryItem {
  id: string;
  itemId: string;
  itemType: LibraryItemType;
  title: string;
  category: string;
  region: string;
  collectionName: string;
  progressPct: number;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface ReadingHistoryItem {
  id: string;
  itemId: string;
  itemType: LibraryItemType;
  title: string;
  category: string;
  progressPct: number;
  updatedAtMs: number;
}

export interface QuizAttempt {
  id: string;
  mode: 'quiz' | 'guess-country' | 'timeline' | 'map' | 'fact-fiction';
  category: string;
  score: number;
  totalQuestions: number;
  percentage: number;
  createdAtMs: number;
}

export type NotificationChannel =
  | 'breaking'
  | 'geopolitics'
  | 'daily-brief'
  | 'favorite-topics'
  | 'saved-updates'
  | 'weekly-summary';

export interface UserNotification {
  id: string;
  channel: NotificationChannel;
  title: string;
  body: string;
  targetPage: PageId;
  read: boolean;
  createdAtMs: number;
}

export interface ActivityLog {
  id: string;
  type: 'read' | 'bookmark' | 'quiz' | 'ai' | 'profile' | 'brief';
  title: string;
  detail: string;
  dayKey: string;
  createdAtMs: number;
}

export interface UserProfile {
  displayName: string;
  fullName: string;
  username: string;
  email: string;
  photoDataUrl: string;
  bio: string;
  country: string;
  language: LanguageCode;
  visibility: ProfileVisibility;
  theme: ThemePreference;
  readingDensity: ReadingDensity;
  fontSize: FontSizeOption;
  emailNotifications: boolean;
  preferredRegions: string[];
  preferredTopics: string[];
  preferredCountries: string[];
  notificationChannels: NotificationChannel[];
  completedBriefIds: string[];
  registeredAtMs: number;
}

export interface AppPersistedState {
  profile: UserProfile;
  collections: LibraryCollection[];
  libraryItems: LibraryItem[];
  readingHistory: ReadingHistoryItem[];
  quizAttempts: QuizAttempt[];
  notifications: UserNotification[];
  activities: ActivityLog[];
}

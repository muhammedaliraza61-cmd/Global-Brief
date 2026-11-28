import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { NavigationShell } from './components/NavigationShell';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { DashboardPage } from './pages/DashboardPage';
import { WorldNewsPage } from './pages/WorldNewsPage';
import { GeopoliticsPage } from './pages/GeopoliticsPage';
import { WorldHistoryPage } from './pages/WorldHistoryPage';
import { CountriesPage } from './pages/CountriesPage';
import { GlobalEconomyPage } from './pages/GlobalEconomyPage';
import { ThinkTankPage } from './pages/ThinkTankPage';
import { LearningCenterPage } from './pages/LearningCenterPage';
import { InsightAiPage } from './pages/InsightAiPage';
import { LibraryPage } from './pages/LibraryPage';
import { ProfilePage } from './pages/ProfilePage';
import { EditProfilePage } from './pages/EditProfilePage';
import { PreferencesPage } from './pages/PreferencesPage';
import { NotificationsPage } from './pages/NotificationsPage';
import { AccountSettingsPage, PrivacyPolicyPage, TermsPage } from './pages/AccountSettingsPage';
import { AuthPage } from './pages/AuthPage';

const PageRouter: React.FC = () => {
  const { activePage } = useApp();

  switch (activePage) {
    case 'news':
      return <WorldNewsPage />;
    case 'geopolitics':
      return <GeopoliticsPage />;
    case 'history':
      return <WorldHistoryPage />;
    case 'countries':
      return <CountriesPage />;
    case 'economy':
      return <GlobalEconomyPage />;
    case 'thinktank':
      return <ThinkTankPage />;
    case 'learning':
      return <LearningCenterPage />;
    case 'ai':
      return <InsightAiPage />;
    case 'library':
      return <LibraryPage />;
    case 'profile':
      return <ProfilePage />;
    case 'edit-profile':
      return <EditProfilePage />;
    case 'preferences':
      return <PreferencesPage />;
    case 'notifications':
      return <NotificationsPage />;
    case 'account-settings':
      return <AccountSettingsPage />;
    case 'auth':
      return <AuthPage />;
    case 'privacy':
      return <PrivacyPolicyPage />;
    case 'terms':
      return <TermsPage />;
    case 'dashboard':
    default:
      return <DashboardPage />;
  }
};

export default function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <NavigationShell>
          <PageRouter />
        </NavigationShell>
        <GlobalSearchModal />
      </AppProvider>
    </ErrorBoundary>
  );
}

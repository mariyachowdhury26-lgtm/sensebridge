import { useEffect, useMemo, useState } from 'react';
import HomePage from '@pages/HomePage';
import CommunicationPage from '@pages/CommunicationPage';
import CalmPage from '@pages/CalmPage';
import SchedulePage from '@pages/SchedulePage';
import SettingsPage from '@pages/SettingsPage';
import NavBar from '@components/NavBar';
import { AccessibilityProvider, useAccessibility } from '@context/AccessibilityContext';
import { defaultAmbientTracks, defaultCards, defaultCategories, defaultSchedule } from '@data';
import { getAppState, saveAppState } from '@services/storage';
import { exportBackup, importBackup } from '@services/backup';
import type { AppPage, PictureCard, SentenceItem, AccessibilityPreferences, AmbientTrack, ScheduleItem } from '@types';

function ApplicationShell(): JSX.Element {
  const { preferences: accessibility, setAccessibility } = useAccessibility();
  const [currentPage, setCurrentPage] = useState<AppPage>('home');
  const [cards, setCards] = useState<PictureCard[]>(defaultCards);
  const [categories] = useState(defaultCategories);
  const [tracks] = useState<AmbientTrack[]>(defaultAmbientTracks);
  const [schedule, setSchedule] = useState<ScheduleItem[]>(defaultSchedule);
  const [selectedTrackId, setSelectedTrackId] = useState(defaultAmbientTracks[0]?.id ?? 'rain');

  useEffect(() => {
    async function hydrate() {
      const persisted = await getAppState();
      if (persisted) {
        setCards(persisted.cards ?? defaultCards);
        setAccessibility(persisted.accessibility.settings ?? accessibility.settings);
        setSelectedTrackId(persisted.selectedTrackId ?? defaultAmbientTracks[0]?.id ?? 'rain');
        setSchedule(persisted.schedule ?? defaultSchedule);
      }
    }
    void hydrate();
  }, [setAccessibility, accessibility.settings]);

  useEffect(() => {
    saveAppState({ cards, accessibility, selectedTrackId, schedule });
  }, [cards, accessibility, selectedTrackId, schedule]);

  const handleCardTap = (card: PictureCard) => {
    console.log('Card tapped:', card.label);
  };

  const handleSentenceSubmit = (items: SentenceItem[]) => {
    if (items.length > 0) {
      console.log('Sentence:', items.map(item => item.label).join(' '));
    }
  };

  const handleScheduleToggle = (id: string) => {
    setSchedule(prev => prev.map(item => item.id === id ? { ...item, isCompleted: !item.isCompleted } : item));
  };

  const handleExportData = async () => {
    await exportBackup();
  };

  const handleImportData = async (file: File) => {
    const backup = await importBackup(file);
    const appState = backup.data.appState;

    if (appState) {
      setCards(appState.cards ?? defaultCards);
      setAccessibility(appState.accessibility.settings ?? accessibility.settings);
      setSelectedTrackId(appState.selectedTrackId ?? defaultAmbientTracks[0]?.id ?? 'rain');
      setSchedule(appState.schedule ?? defaultSchedule);
    }
  };

  const onUpdateAccessibility = (preferences: AccessibilityPreferences) => {
    setAccessibility(preferences.settings);
  };

  const onCardsChange = (updatedCards: PictureCard[]) => {
    setCards(updatedCards);
  };

  const pageProps = useMemo(() => ({
    cards,
    categories,
    tracks,
    schedule,
    accessibility,
    selectedTrackId,
    onCardTap: handleCardTap,
    onSentenceSubmit: handleSentenceSubmit,
    onTrackSelect: setSelectedTrackId,
    onScheduleToggle: handleScheduleToggle,
    onToggleComplete: handleScheduleToggle,
    onReviewPrivacy: () => setCurrentPage('settings'),
    onUpdateAccessibility,
    onExportData: handleExportData,
    onImportData: handleImportData,
    onCardsChange
  }), [
    cards,
    categories,
    tracks,
    schedule,
    accessibility,
    selectedTrackId,
    onUpdateAccessibility,
    onCardsChange
  ]);

  return (
    <div className={`min-h-screen bg-sb-bg ${accessibility.highContrast ? 'theme-high-contrast' : ''}`}>
      <div className="mx-auto max-w-[1200px] pb-28">
        {currentPage === 'home' && <HomePage {...pageProps} />}
        {currentPage === 'communication' && <CommunicationPage {...pageProps} />}
        {currentPage === 'calm' && <CalmPage {...pageProps} />}
        {currentPage === 'schedule' && <SchedulePage {...pageProps} />}
        {currentPage === 'settings' && <SettingsPage {...pageProps} />}
      </div>

      <footer className="fixed bottom-0 left-0 right-0 border-t border-sb-border bg-white shadow-[0_-1px_0_rgba(148,163,184,0.08)]">
        <NavBar currentPage={currentPage} onNavigate={setCurrentPage} showBack={currentPage !== 'home'} onBack={() => setCurrentPage('home')} title={currentPage === 'settings' ? 'Settings' : undefined} />
      </footer>
    </div>
  );
}

export default function App(): JSX.Element {
  return (
    <AccessibilityProvider>
      <ApplicationShell />
    </AccessibilityProvider>
  );
}

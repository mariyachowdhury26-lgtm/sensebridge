import { useMemo, useState } from 'react';
import type { AccessibilityPreferences, CardCategory, PictureCard } from '@types';
import ParentSettings from '@components/ParentSettings';
import CustomCards from '@components/CustomCards';

interface SettingsPageProps {
  accessibility: AccessibilityPreferences;
  categories: CardCategory[];
  cards: PictureCard[];
  onUpdateAccessibility: (preferences: AccessibilityPreferences) => void;
  onExportData: () => Promise<void>;
  onImportData: (file: File) => Promise<void>;
  onCardsChange: (cards: PictureCard[]) => void;
}

export default function SettingsPage({
  accessibility,
  categories,
  cards,
  onUpdateAccessibility,
  onExportData,
  onImportData,
  onCardsChange
}: SettingsPageProps): JSX.Element {
  const [showHelp, setShowHelp] = useState(true);

  const customCards = useMemo(
    () => cards.filter(card => card.isCustom),
    [cards]
  );

  return (
    <main className="space-y-6 p-4">
      <section className="rounded-card border border-sb-border bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-sb-text">Settings</h2>
            <p className="text-sm text-sb-text-muted">Control accessibility, backup, and custom content for your child-friendly experience.</p>
          </div>
          <button
            type="button"
            onClick={() => setShowHelp(prev => !prev)}
            className="rounded-button bg-sb-bg-soft px-4 py-2 text-sb-text font-semibold"
          >
            {showHelp ? 'Hide help' : 'Show help'}
          </button>
        </div>

        {showHelp && (
          <div className="mt-4 rounded-card border border-sb-border bg-sb-bg-soft p-4 text-sm text-sb-text-muted">
            Tap items to update accessibility options and export or import your family's data safely.
          </div>
        )}
      </section>

      <div className="grid gap-4 xl:grid-cols-2">
        <ParentSettings
          accessibility={accessibility}
          onUpdateAccessibility={onUpdateAccessibility}
          onExportData={onExportData}
          onImportData={onImportData}
        />
        <CustomCards categories={categories} cards={cards} onCardsChange={onCardsChange} />
      </div>

      {customCards.length === 0 && (
        <div className="rounded-card border border-sb-border bg-sb-bg-soft p-4 text-sb-text-muted">
          Add custom cards to make the app more personal and more helpful during communication practice.
        </div>
      )}
    </main>
  );
}

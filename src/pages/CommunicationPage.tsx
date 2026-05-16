import { useMemo, useState } from 'react';
import type { PictureCard, SentenceItem, AccessibilityPreferences, CardCategory } from '@types';
import CardGrid from '@components/CardGrid';
import SentenceBar from '@components/SentenceBar';
import { useSpeech } from '@hooks/useSpeech';

interface CommunicationPageProps {
  cards: PictureCard[];
  categories: CardCategory[];
  accessibility: AccessibilityPreferences;
  onSentenceSubmit: (items: SentenceItem[]) => void;
}

export default function CommunicationPage({
  cards,
  categories,
  accessibility,
  onSentenceSubmit
}: CommunicationPageProps): JSX.Element {
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);
  const [sentenceItems, setSentenceItems] = useState<SentenceItem[]>([]);
  const { speakCurrentSentence } = useSpeech(accessibility.settings);

  const touchSize = accessibility.largeTouchTargets ? 'extra-large' : 'large';

  const handleCardTap = (card: PictureCard) => {
    setSentenceItems(prev => [...prev, { cardId: card.id, label: card.label, timestamp: Date.now() }]);
  };

  const handleRemove = (index: number) => {
    setSentenceItems(prev => prev.filter((_, idx) => idx !== index));
  };

  const handleClear = () => {
    setSentenceItems([]);
  };

  const handleSpeak = () => {
    speakCurrentSentence(sentenceItems.map(item => item.label).join(' '));
    onSentenceSubmit(sentenceItems);
  };

  const assembledSentence = useMemo(
    () => sentenceItems.map(item => item.label).join(' '),
    [sentenceItems]
  );

  return (
    <main className="space-y-6 p-4">
      <section className="space-y-4 rounded-card border border-sb-border bg-white p-4 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-sb-text">Help me say it</h2>
          <p className="text-sm text-sb-text-muted">Tap images to build a sentence, then listen to it together.</p>
        </div>

        <SentenceBar
          items={sentenceItems}
          onRemove={handleRemove}
          onClear={handleClear}
          onSpeak={handleSpeak}
          touchSize={touchSize}
        />

        <div className="rounded-card border border-sb-border bg-sb-bg-soft p-4">
          <p className="text-sm text-sb-text-muted">Preview</p>
          <p className="mt-2 text-base font-semibold text-sb-text">{assembledSentence || 'No cards selected yet.'}</p>
        </div>

        <div className="rounded-card border border-sb-border bg-sb-bg-soft p-4">
          <CardGrid
            cards={cards}
            categories={categories}
            activeCategoryId={activeCategoryId}
            touchSize={touchSize}
            onCardTap={handleCardTap}
            onCategoryChange={setActiveCategoryId}
          />
        </div>
      </section>
    </main>
  );
}

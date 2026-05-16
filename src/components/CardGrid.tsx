import { useMemo } from 'react';
import Card from './Card';
import type { PictureCard, CardCategory } from '@types';

interface CardGridProps {
  cards: PictureCard[];
  categories: CardCategory[];
  activeCategoryId: string | null;
  touchSize?: 'standard' | 'large' | 'extra-large';
  onCardTap: (card: PictureCard) => void;
  onCategoryChange: (categoryId: string) => void;
}

export default function CardGrid({
  cards,
  categories,
  activeCategoryId,
  touchSize = 'standard',
  onCardTap,
  onCategoryChange
}: CardGridProps): JSX.Element {
  const filteredCards = useMemo(() => {
    if (!activeCategoryId) return cards;
    return cards.filter(c => c.categoryId === activeCategoryId);
  }, [cards, activeCategoryId]);

  return (
    <div className="flex flex-col h-full">
      <div className="flex gap-2 p-3 overflow-x-auto scrollbar-hide border-b border-sb-border bg-sb-bg-soft">
        {categories.map(category => (
          <button
            key={category.id}
            onClick={() => onCategoryChange(category.id)}
            className={`
              flex-shrink-0 px-4 py-2 rounded-button font-semibold text-sm
              transition-colors duration-sensory ease-sensory
              ${activeCategoryId === category.id
                ? 'bg-sb-primary text-white'
                : 'bg-white text-sb-text-muted border border-sb-border hover:bg-sb-bg-soft'
              }
            `}
          >
            {category.name}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <div className="grid grid-cols-4 gap-3 place-items-center">
          {filteredCards.map(card => (
            <Card
              key={card.id}
              card={card}
              size={touchSize}
              onTap={onCardTap}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

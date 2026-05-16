import { useMemo, useState } from 'react';
import type { PictureCard, CardCategory } from '@types';
import { addCustomCard, deleteCustomCard } from '@services/storage';

interface CustomCardsProps {
  categories: CardCategory[];
  cards: PictureCard[];
  onCardsChange: (cards: PictureCard[]) => void;
}

export default function CustomCards({ categories, cards, onCardsChange }: CustomCardsProps): JSX.Element {
  const [label, setLabel] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [categoryId, setCategoryId] = useState(categories[0]?.id ?? '');

  const customCards = useMemo(
    () => cards.filter(card => card.isCustom),
    [cards]
  );

  const handleAddCard = async () => {
    if (!label || !imageUrl || !categoryId) return;
    const newCard = await addCustomCard({
      id: `${categoryId}-${Date.now()}`,
      label,
      imageUrl,
      categoryId,
      isCustom: true,
      createdAt: Date.now()
    });
    onCardsChange([...cards, newCard]);
    setLabel('');
    setImageUrl('');
  };

  const handleDelete = async (id: string) => {
    await deleteCustomCard(id);
    onCardsChange(cards.filter(card => card.id !== id));
  };

  return (
    <section className="space-y-4 rounded-card border border-sb-border bg-white p-4 shadow-sm">
      <div>
        <h2 className="text-lg font-semibold text-sb-text">Create custom cards</h2>
        <p className="text-sm text-sb-text-muted">Add your own pictures and words for daily communication.</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <label className="space-y-2">
          <span className="text-sm font-semibold text-sb-text">Label</span>
          <input
            type="text"
            value={label}
            onChange={(event) => setLabel(event.target.value)}
            className="w-full rounded-button border border-sb-border bg-sb-bg-soft px-3 py-2 focus:ring-2 focus:ring-sb-primary"
          />
        </label>
        <label className="space-y-2">
          <span className="text-sm font-semibold text-sb-text">Image URL</span>
          <input
            type="url"
            value={imageUrl}
            onChange={(event) => setImageUrl(event.target.value)}
            className="w-full rounded-button border border-sb-border bg-sb-bg-soft px-3 py-2 focus:ring-2 focus:ring-sb-primary"
          />
        </label>
        <label className="space-y-2">
          <span className="text-sm font-semibold text-sb-text">Category</span>
          <select
            value={categoryId}
            onChange={(event) => setCategoryId(event.target.value)}
            className="w-full rounded-button border border-sb-border bg-sb-bg-soft px-3 py-2 focus:ring-2 focus:ring-sb-primary"
          >
            {categories.map(category => (
              <option key={category.id} value={category.id}>{category.name}</option>
            ))}
          </select>
        </label>
      </div>

      <button
        type="button"
        onClick={handleAddCard}
        className="rounded-button bg-sb-success px-4 py-3 text-white font-semibold shadow-md hover:bg-sb-success-dark"
      >
        Add custom card
      </button>

      {customCards.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-base font-semibold text-sb-text">Your custom cards</h3>
          <div className="grid gap-3">
            {customCards.map(card => (
              <div key={card.id} className="flex items-center justify-between rounded-button border border-sb-border bg-sb-bg-soft p-3">
                <div className="flex items-center gap-3">
                  <img src={card.imageUrl} alt={card.label} className="h-12 w-12 rounded-full object-cover" />
                  <div>
                    <p className="font-semibold text-sb-text">{card.label}</p>
                    <p className="text-sm text-sb-text-muted">{categories.find(cat => cat.id === card.categoryId)?.name ?? 'Custom'}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(card.id)}
                  className="rounded-button border border-sb-danger/30 bg-sb-danger/10 px-3 py-2 text-sb-danger font-semibold"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

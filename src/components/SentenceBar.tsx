import { motion, AnimatePresence } from 'framer-motion';
import { useCallback } from 'react';
import type { SentenceItem } from '@types';

interface SentenceBarProps {
  items: SentenceItem[];
  onRemove: (index: number) => void;
  onClear: () => void;
  onSpeak: () => void;
  touchSize?: 'standard' | 'large' | 'extra-large';
}

const barHeight = {
  standard: 'h-[76px]',
  large: 'h-[96px]',
  'extra-large': 'h-[120px]'
};

export default function SentenceBar({
  items,
  onRemove,
  onClear,
  onSpeak,
  touchSize = 'standard'
}: SentenceBarProps): JSX.Element {
  const handleSpeak = useCallback(() => {
    onSpeak();
  }, [onSpeak]);

  return (
    <div className={`${barHeight[touchSize]} flex items-center gap-2 px-3 py-2 bg-sb-primary/10 border-y-2 border-sb-primary`}>
      <div className="flex-1 flex items-center gap-2 overflow-x-auto scrollbar-hide min-w-0">
        <AnimatePresence mode="popLayout">
          {items.map((item, index) => (
            <motion.button
              key={`${item.cardId}-${index}`}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
              onClick={() => onRemove(index)}
              className="flex-shrink-0 px-3 py-1.5 rounded-button bg-white border-2 border-sb-primary text-sb-text font-semibold text-sm shadow-sm"
            >
              {item.label}
            </motion.button>
          ))}
        </AnimatePresence>

        {items.length === 0 && (
          <span className="text-sb-text-muted text-sm italic">Tap cards to build a sentence...</span>
        )}
      </div>

      <div className="flex items-center gap-2 flex-shrink-0">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={handleSpeak}
          disabled={items.length === 0}
          className={`
            px-4 py-2 rounded-button font-bold text-sm
            ${items.length > 0
              ? 'bg-sb-primary text-white shadow-md'
              : 'bg-sb-border text-sb-text-muted cursor-not-allowed'
            }
          `}
        >
          Speak
        </motion.button>

        {items.length > 0 && (
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={onClear}
            className="px-3 py-2 rounded-button bg-sb-danger/10 text-sb-danger font-semibold text-sm border border-sb-danger/30"
          >
            Clear
          </motion.button>
        )}
      </div>
    </div>
  );
}

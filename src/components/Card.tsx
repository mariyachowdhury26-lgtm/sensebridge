import { motion } from 'framer-motion';
import type { PictureCard } from '@types';

interface CardProps {
  card: PictureCard;
  size?: 'standard' | 'large' | 'extra-large';
  onTap: (card: PictureCard) => void;
  isSelected?: boolean;
  showLabel?: boolean;
}

const sizeClasses = {
  standard: 'w-[76px] h-[76px] min-w-[64px] min-h-[64px]',
  large: 'w-[96px] h-[96px] min-w-[64px] min-h-[64px]',
  'extra-large': 'w-[120px] h-[120px] min-w-[64px] min-h-[64px]'
};

const imageSizes = {
  standard: 'w-10 h-10',
  large: 'w-12 h-12',
  'extra-large': 'w-14 h-14'
};

const labelSizes = {
  standard: 'text-xs',
  large: 'text-sm',
  'extra-large': 'text-base'
};

export default function Card({
  card,
  size = 'standard',
  onTap,
  isSelected = false,
  showLabel = true
}: CardProps): JSX.Element {
  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      whileHover={{ scale: 1.02, y: -2 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      onClick={() => onTap(card)}
      className={`
        ${sizeClasses[size]}
        flex flex-col items-center justify-center
        rounded-card bg-white card-shadow
        border border-sb-border-secondary
        transition-all duration-sensory ease-sensory
        hover:card-shadow-hover hover:border-sb-primary-300
        ${isSelected
          ? 'border-sb-secondary-500 card-shadow-active bg-sb-primary-50 ring-2 ring-sb-secondary-500/20'
          : 'hover:bg-sb-secondary-50'
        }
        focus:outline-none focus:ring-2 focus:ring-sb-secondary-500 focus:ring-offset-2
        overflow-hidden relative group
      `}
      aria-label={card.label}
    >
      {/* Subtle gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-sb-primary-500/0 to-sb-accent-500/0 group-hover:from-sb-primary-500/5 group-hover:to-sb-accent-500/5 transition-all duration-300 rounded-card" />

      <div className="relative z-10 flex flex-col items-center justify-center w-full h-full p-2">
        <img
          src={card.imageUrl}
          alt=""
          className={`${imageSizes[size]} object-contain mb-1 transition-transform duration-200 group-hover:scale-110`}
          loading="lazy"
          onError={(e) => {
            const target = e.currentTarget;
            target.style.display = 'none';
            target.parentElement?.classList.add('bg-sb-primary-50');
            const fallback = document.createElement('span');
            fallback.className = 'text-2xl font-bold text-sb-primary-600';
            fallback.textContent = card.label.charAt(0).toUpperCase();
            target.parentElement?.appendChild(fallback);
          }}
        />
        {showLabel && (
          <span className={`${labelSizes[size]} font-semibold text-sb-text truncate max-w-full px-1 text-center leading-tight`}>
            {card.label}
          </span>
        )}
      </div>

      {/* Selection indicator */}
      {isSelected && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute -top-1 -right-1 w-4 h-4 bg-sb-secondary-500 rounded-full flex items-center justify-center"
        >
          <span className="text-white text-xs">✓</span>
        </motion.div>
      )}
    </motion.button>
  );
}

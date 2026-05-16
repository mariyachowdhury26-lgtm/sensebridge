import { motion } from 'framer-motion';
import type { AppPage } from '@types';

interface NavBarProps {
  currentPage: AppPage;
  onNavigate: (page: AppPage) => void;
  showBack?: boolean;
  onBack?: () => void;
  title?: string;
}

const navItems: Array<{ page: AppPage; label: string; icon: string }> = [
  { page: 'home', label: 'Home', icon: '🏠' },
  { page: 'communication', label: 'Talk', icon: '💬' },
  { page: 'calm', label: 'Calm', icon: '🌊' },
  { page: 'schedule', label: 'Plan', icon: '📋' }
];

export default function NavBar({
  currentPage,
  onNavigate,
  showBack = false,
  onBack,
  title
}: NavBarProps): JSX.Element {
  return (
    <div className="flex flex-col">
      {title && (
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="flex items-center justify-between px-6 py-4 glass border-b border-sb-border-secondary/50 backdrop-blur-md"
        >
          {showBack && onBack ? (
            <motion.button
              whileTap={{ scale: 0.95 }}
              whileHover={{ scale: 1.05 }}
              onClick={onBack}
              className="flex items-center gap-2 text-sb-primary-600 font-semibold text-sm px-3 py-2 rounded-button hover:bg-sb-primary-50 transition-colors duration-fast"
            >
              <span className="text-lg">←</span> Back
            </motion.button>
          ) : (
            <div className="w-20" />
          )}
          <h1 className="text-heading font-bold text-sb-text bg-gradient-to-r from-sb-primary-600 to-sb-secondary-600 bg-clip-text text-transparent">
            {title}
          </h1>
          <div className="w-20" />
        </motion.div>
      )}

      <motion.nav
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="flex items-center justify-around px-4 py-3 glass border-t border-sb-border-secondary/50 backdrop-blur-md safe-area-bottom"
      >
        {navItems.map((item, index) => (
          <motion.button
            key={item.page}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: index * 0.1 }}
            whileTap={{ scale: 0.95 }}
            whileHover={{ scale: 1.05, y: -2 }}
            onClick={() => onNavigate(item.page)}
            className={`
              flex flex-col items-center gap-1 px-4 py-3 rounded-button relative
              transition-all duration-sensory ease-sensory min-w-[4rem]
              ${currentPage === item.page
                ? 'bg-sb-secondary-500 text-white shadow-lg shadow-sb-secondary-500/25'
                : 'text-sb-text-secondary hover:text-sb-primary-600 hover:bg-sb-primary-50'
              }
            `}
          >
            <span className="text-xl" aria-hidden="true">{item.icon}</span>
            <span className="text-xs font-semibold leading-tight">{item.label}</span>

            {/* Active indicator */}
            {currentPage === item.page && (
              <motion.div
                layoutId="activeTab"
                className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-6 h-1 bg-white rounded-full"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
          </motion.button>
        ))}
      </motion.nav>
    </div>
  );
}

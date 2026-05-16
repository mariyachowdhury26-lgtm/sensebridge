import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import type { PictureCard, AmbientTrack, ScheduleItem as ScheduleItemType, AccessibilityPreferences, CardCategory } from '@types';
import CardGrid from '@components/CardGrid';
import SoundPlayer from '@components/SoundPlayer';
import BreathingCircle from '@components/BreathingCircle';
import ScheduleItem from '@components/ScheduleItem';
import PrivacyShield from '@components/PrivacyShield';

interface HomePageProps {
  cards: PictureCard[];
  categories: CardCategory[];
  tracks: AmbientTrack[];
  schedule: ScheduleItemType[];
  accessibility: AccessibilityPreferences;
  onCardTap: (card: PictureCard) => void;
  onTrackSelect: (trackId: string) => void;
  selectedTrackId: string;
  onScheduleToggle: (id: string) => void;
  onReviewPrivacy: () => void;
}

export default function HomePage({
  cards,
  categories,
  tracks,
  schedule,
  accessibility,
  onCardTap,
  onTrackSelect,
  selectedTrackId,
  onScheduleToggle,
  onReviewPrivacy
}: HomePageProps): JSX.Element {
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);
  const [breathingActive, setBreathingActive] = useState(false);

  const recentCards = useMemo(() => cards.slice(0, 8), [cards]);

  return (
    <motion.main
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="min-h-screen bg-gradient-to-br from-sb-primary-50 via-sb-secondary-50 to-sb-accent-50 p-4 space-y-8"
    >
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.6 }}
        className="glass rounded-2xl p-6 shadow-xl border border-white/20"
      >
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-sb-primary-600 via-sb-secondary-600 to-sb-accent-600 bg-clip-text text-transparent">
              SenseBridge
            </h1>
            <p className="text-lg text-sb-text-secondary max-w-md">
              A calm, visual communication toolkit designed for children and families.
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 bg-gradient-to-r from-sb-primary-500 via-sb-secondary-500 to-sb-accent-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 btn-hover-lift"
          >
            Focus Mode
          </motion.button>
        </div>
      </motion.section>

      {/* Main Content Grid */}
      <div className="grid gap-8 lg:grid-cols-5">
        {/* Cards Section */}
        <motion.section
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="lg:col-span-3 space-y-6"
        >
          <div className="glass rounded-2xl p-6 shadow-lg border border-white/20">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-sb-text">Communication Cards</h2>
                <p className="text-sb-text-secondary">Tap cards to build sentences and express yourself</p>
              </div>
            </div>
            <CardGrid
              cards={recentCards}
              categories={categories}
              activeCategoryId={activeCategoryId}
              touchSize={accessibility.largeTouchTargets ? 'extra-large' : 'large'}
              onCardTap={onCardTap}
              onCategoryChange={setActiveCategoryId}
            />
          </div>
        </motion.section>

        {/* Sidebar */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="lg:col-span-2 space-y-6"
        >
          {/* Sound Player */}
          <div className="glass rounded-2xl p-6 shadow-lg border border-white/20">
            <SoundPlayer
              tracks={tracks}
              selectedTrackId={selectedTrackId}
              onSelectTrack={onTrackSelect}
            />
          </div>

          {/* Breathing Exercise */}
          <div className="glass rounded-2xl p-6 shadow-lg border border-white/20">
            <BreathingCircle
              isActive={breathingActive}
              durationSeconds={10}
              onToggle={() => setBreathingActive(prev => !prev)}
            />
          </div>
        </motion.div>
      </div>

      {/* Schedule Section */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="glass rounded-2xl p-6 shadow-lg border border-white/20"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-sb-text">Daily Schedule</h2>
            <p className="text-sb-text-secondary">Keep transitions gentle with a visual routine</p>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {schedule.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index, duration: 0.4 }}
            >
              <ScheduleItem item={item} onToggleComplete={onScheduleToggle} />
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Privacy Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
      >
        <PrivacyShield onReviewPrivacy={onReviewPrivacy} />
      </motion.div>
    </motion.main>
  );
}

import { motion } from 'framer-motion';

interface PrivacyShieldProps {
  onReviewPrivacy: () => void;
}

export default function PrivacyShield({ onReviewPrivacy }: PrivacyShieldProps): JSX.Element {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="glass rounded-2xl border border-white/20 shadow-xl p-6"
    >
      <div className="flex items-start gap-4">
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 3, repeat: Infinity, repeatDelay: 5 }}
          className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-sb-primary-500 to-sb-secondary-500 rounded-xl flex items-center justify-center shadow-lg"
        >
          <span className="text-2xl" aria-hidden="true">🔒</span>
        </motion.div>
        <div className="flex-1 space-y-3">
          <div>
            <h2 className="text-xl font-bold text-sb-text mb-2">Privacy built for families</h2>
            <p className="text-sb-text-secondary leading-relaxed">
              SenseBridge works fully on this device. No personal voice, device, or activity data leaves your tablet unless you choose to export it.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="glass rounded-xl border border-white/30 p-4 shadow-md"
            >
              <p className="font-semibold text-sb-text mb-1">Local only</p>
              <p className="text-sm text-sb-text-secondary">Speech and cards stay on your device.</p>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="glass rounded-xl border border-white/30 p-4 shadow-md"
            >
              <p className="font-semibold text-sb-text mb-1">Safe export</p>
              <p className="text-sm text-sb-text-secondary">Backup data as a file you control, with optional password protection in future updates.</p>
            </motion.div>
          </div>

          <motion.button
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.98 }}
            type="button"
            onClick={onReviewPrivacy}
            className="w-full bg-gradient-to-r from-sb-primary-500 via-sb-secondary-500 to-sb-accent-500 text-white font-semibold py-3 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 btn-hover-lift"
          >
            Review privacy details
          </motion.button>
        </div>
      </div>
    </motion.section>
  );
}

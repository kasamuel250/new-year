import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'

export default function Loader() {
  return (
    <motion.div
      className="loader"
      role="status"
      aria-live="polite"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.7, ease: 'easeInOut' } }}
    >
      <div className="loader-aurora" aria-hidden="true" />
      <div className="loader-content">
        <div className="loader-emblem" aria-hidden="true">
          <svg viewBox="0 0 120 120" className="loader-emblem-svg">
            <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(216,182,106,0.22)" strokeWidth="1" />
            <circle
              cx="60"
              cy="60"
              r="44"
              fill="none"
              stroke="rgba(216,182,106,0.5)"
              strokeWidth="0.7"
              strokeDasharray="2 7"
              className="loader-dashes"
            />
          </svg>
          <span className="loader-letter">O</span>
          <Sparkles className="loader-spark" size={16} strokeWidth={1.5} aria-hidden="true" />
        </div>
        <p className="eyebrow loader-eyebrow">A Christmas Surprise</p>
        <p className="loader-title">Preparing something made just for you</p>
        <div className="loader-progress" aria-hidden="true">
          <span />
        </div>
        <p className="loader-name">K. Teta Ornella</p>
      </div>
    </motion.div>
  )
}

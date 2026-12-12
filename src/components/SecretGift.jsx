import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Gift, Heart, RotateCcw, Sparkles } from 'lucide-react'
import { GoldDivider } from './Ornaments.jsx'
import { secretGift } from '../data/content.js'

const sparks = Array.from({ length: 18 }, (_, index) => ({
  x: `${Math.cos((index / 18) * Math.PI * 2) * (55 + (index % 4) * 22)}px`,
  y: `${Math.sin((index / 18) * Math.PI * 2) * (45 + (index % 3) * 20) - 40}px`,
  delay: `${(index % 6) * 0.05}s`,
}))

export default function SecretGift() {
  const [opened, setOpened] = useState(false)

  return (
    <section id="gift" className="section gift-section" aria-labelledby="gift-title">
      <div className="section-glow gift-glow-a" aria-hidden="true" />
      <div className="section-glow gift-glow-b" aria-hidden="true" />

      <div className="container">
        <header className="section-head reveal">
          <p className="eyebrow">
            <Gift size={13} strokeWidth={1.4} aria-hidden="true" />
            {secretGift.eyebrow}
          </p>
          <h2 id="gift-title" className="section-title">
            {secretGift.title}
          </h2>
          <GoldDivider />
          <p className="section-sub">{secretGift.hint}</p>
        </header>

        <div className="gift-feature">
          <div className="gift-visual-wrap">
            <button
              type="button"
              className={`gift-box ${opened ? 'is-open' : ''}`}
              onClick={() => setOpened((value) => !value)}
              aria-label={opened ? 'Close the secret gift' : 'Open the secret gift'}
              aria-expanded={opened}
            >
              <span className="gift-box-aura" aria-hidden="true" />
              <span className="gift-lid" aria-hidden="true">
                <span className="gift-bow">
                  <span className="bow-loop bow-loop-left" />
                  <span className="bow-loop bow-loop-right" />
                  <span className="bow-knot" />
                </span>
                <span className="gift-ribbon gift-ribbon-v" />
                <span className="gift-ribbon gift-ribbon-h" />
              </span>
              <span className="gift-base" aria-hidden="true">
                <span className="gift-ribbon gift-ribbon-v" />
                <span className="gift-ribbon gift-ribbon-h" />
                <span className="gift-face-shine" />
                <span className="gift-monogram">O</span>
              </span>
              <span className="gift-sparks" aria-hidden="true">
                {sparks.map((spark, index) => (
                  <i
                    key={index}
                    style={{
                      '--spark-x': spark.x,
                      '--spark-y': spark.y,
                      animationDelay: spark.delay,
                    }}
                  />
                ))}
              </span>
            </button>

            <p className="gift-instruction">
              {opened ? 'A little light escaped the box.' : 'Tap the gift, or use the button below.'}
            </p>
          </div>

          <div className="gift-message-column">
            <AnimatePresence mode="wait">
              {!opened ? (
                <motion.div
                  key="sealed"
                  className="gift-sealed-card"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -18, transition: { duration: 0.25 } }}
                  transition={{ duration: 0.6 }}
                >
                  <span className="gift-sealed-icon">
                    <Gift size={26} strokeWidth={1.2} aria-hidden="true" />
                  </span>
                  <h3>Something is waiting inside</h3>
                  <p>
                    Not jewellery, not flowers. Something quieter, and much more personal.
                    It was chosen with you in mind.
                  </p>
                  <button
                    type="button"
                    className="btn btn-gold"
                    onClick={() => setOpened(true)}
                  >
                    <Gift size={16} strokeWidth={1.6} aria-hidden="true" />
                    <span>{secretGift.button}</span>
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="message"
                  className="gift-message-card"
                  role="status"
                  aria-live="polite"
                  initial={{ opacity: 0, y: 24, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="gift-message-eyebrow">
                    <Sparkles size={14} strokeWidth={1.4} aria-hidden="true" />
                    From my heart to yours
                  </p>
                  {secretGift.message.map((paragraph, index) => (
                    <p key={index} className={index === 1 ? 'gift-message-emphasis' : ''}>
                      {paragraph}
                    </p>
                  ))}
                  <div className="gift-message-sign">
                    <Heart size={14} strokeWidth={1.4} aria-hidden="true" />
                    <span>Always, for you</span>
                  </div>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => setOpened(false)}
                  >
                    <RotateCcw size={16} strokeWidth={1.6} aria-hidden="true" />
                    <span>{secretGift.again}</span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Heart,
  MessageCircle,
  RotateCw,
  Sparkles,
  Star,
} from 'lucide-react'
import { GoldDivider } from './Ornaments.jsx'
import {
  greetingCard,
  littleMessages,
  newYearWishes,
  recipient,
} from '../data/content.js'

function pickDifferent(list, current) {
  if (list.length < 2) return list[0]
  let next = current
  let guard = 0
  while (next === current && guard < 12) {
    next = list[Math.floor(Math.random() * list.length)]
    guard += 1
  }
  return next
}

export default function Wishes() {
  const [message, setMessage] = useState(littleMessages[0])
  const [messageCount, setMessageCount] = useState(0)
  const [wish, setWish] = useState(newYearWishes[0])
  const [wishCount, setWishCount] = useState(0)
  const [flipped, setFlipped] = useState(false)

  const revealMessage = () => {
    setMessage((current) => pickDifferent(littleMessages, current))
    setMessageCount((count) => count + 1)
  }

  const revealWish = () => {
    setWish((current) => pickDifferent(newYearWishes, current))
    setWishCount((count) => count + 1)
  }

  return (
    <section id="wishes" className="section wishes-section" aria-labelledby="wishes-title">
      <div className="section-glow wishes-glow" aria-hidden="true" />
      <div className="container">
        <header className="section-head reveal">
          <p className="eyebrow">
            <Sparkles size={13} strokeWidth={1.4} aria-hidden="true" />
            Little Moments, Just For You
          </p>
          <h2 id="wishes-title" className="section-title">
            Three Small <span className="script-accent">Treasures</span>
          </h2>
          <GoldDivider />
          <p className="section-sub">
            Three quiet interactions, each holding a little piece of what I wish for you.
          </p>
        </header>

        <div className="wishes-grid">
          <article className="wish-card reveal">
            <span className="wish-index" aria-hidden="true">I</span>
            <span className="wish-icon">
              <MessageCircle size={22} strokeWidth={1.3} aria-hidden="true" />
            </span>
            <h3>A Little Message For You</h3>
            <p className="wish-hint">A small thought, drawn at random, meant only for you.</p>

            <div className="wish-reveal" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.p
                  key={messageCount}
                  className="wish-message"
                  initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -10, transition: { duration: 0.2 } }}
                  transition={{ duration: 0.55, ease: 'easeOut' }}
                >
                  {message}
                </motion.p>
              </AnimatePresence>
            </div>

            <button type="button" className="btn btn-ghost wish-button" onClick={revealMessage}>
              <RotateCw size={15} strokeWidth={1.6} aria-hidden="true" />
              <span>{messageCount === 0 ? 'Reveal a Message' : 'Another Little Message'}</span>
            </button>
          </article>

          <article className="wish-card wish-card-featured reveal">
            <span className="wish-index" aria-hidden="true">II</span>
            <span className="wish-icon">
              <Star size={22} strokeWidth={1.3} aria-hidden="true" />
            </span>
            <h3>A Wish For Your 2027</h3>
            <p className="wish-hint">
              Draw one wish from the year ahead. You may keep every one of them.
            </p>

            <div className="wish-orb-wrap">
              <span className="wish-orb" aria-hidden="true">
                <span className="wish-orb-core" />
                <span className="wish-orb-ring" />
              </span>
              <div className="wish-reveal wish-reveal-orb" aria-live="polite">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={wishCount}
                    className="wish-wish"
                    initial={{ opacity: 0, scale: 0.94, filter: 'blur(8px)' }}
                    animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, scale: 1.03, transition: { duration: 0.2 } }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                  >
                    {wish}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>

            <button type="button" className="btn btn-gold wish-button" onClick={revealWish}>
              <Sparkles size={15} strokeWidth={1.6} aria-hidden="true" />
              <span>{wishCount === 0 ? 'Make a Wish' : 'Draw Another Wish'}</span>
            </button>
          </article>

          <article className="wish-card reveal">
            <span className="wish-index" aria-hidden="true">III</span>
            <span className="wish-icon">
              <Heart size={22} strokeWidth={1.3} aria-hidden="true" />
            </span>
            <h3>{greetingCard.eyebrow}</h3>
            <p className="wish-hint">{greetingCard.hint}</p>

            <div className="card-stage">
              <div
                className={`greeting-card ${flipped ? 'is-flipped' : ''}`}
                onClick={() => setFlipped((value) => !value)}
                data-cursor="hover"
              >
                <div className="greeting-card-inner">
                  <div className="greeting-face greeting-front">
                    <span className="greeting-ornament" aria-hidden="true">
                      <Star size={15} strokeWidth={1.1} />
                    </span>
                    <p className="greeting-front-label">{greetingCard.frontLabel}</p>
                    <span className="greeting-monogram" aria-hidden="true">O</span>
                    <p className="greeting-front-quote">{greetingCard.frontQuote}</p>
                    <span className="greeting-front-year">Christmas 2026</span>
                  </div>
                  <div className="greeting-face greeting-back">
                    <p className="greeting-back-title">{greetingCard.backTitle}</p>
                    <p className="greeting-back-message">{greetingCard.backMessage}</p>
                    <span className="greeting-signature">{recipient.signature}</span>
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              className="btn btn-ghost wish-button"
              onClick={() => setFlipped((value) => !value)}
              aria-pressed={flipped}
            >
              <RotateCw size={15} strokeWidth={1.6} aria-hidden="true" />
              <span>{flipped ? greetingCard.backButton : greetingCard.button}</span>
            </button>
          </article>
        </div>
      </div>
    </section>
  )
}

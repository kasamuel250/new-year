import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Feather, Heart, Mail, RotateCcw, Sparkles } from 'lucide-react'
import { GoldDivider, WaxSeal } from './Ornaments.jsx'
import { letter, recipient } from '../data/content.js'

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07, delayChildren: 0.15 },
  },
}

const item = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function Letter() {
  const [opened, setOpened] = useState(false)
  const [replayKey, setReplayKey] = useState(0)
  const paperRef = useRef(null)

  const openLetter = () => {
    setOpened(true)
    setReplayKey((key) => key + 1)
  }

  const readAgain = () => {
    setOpened(true)
    setReplayKey((key) => key + 1)
    window.setTimeout(() => {
      paperRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 80)
  }

  return (
    <section id="letter" className="section letter-section" aria-labelledby="letter-title">
      <div className="section-glow letter-glow-a" aria-hidden="true" />
      <div className="section-glow letter-glow-b" aria-hidden="true" />
      <div className="floating-deco letter-deco-a" aria-hidden="true">
        <Heart size={18} strokeWidth={1} />
      </div>
      <div className="floating-deco letter-deco-b" aria-hidden="true">
        <Feather size={22} strokeWidth={1} />
      </div>

      <div className="container">
        <header className="section-head reveal">
          <p className="eyebrow">
            <Mail size={13} strokeWidth={1.4} aria-hidden="true" />
            {letter.eyebrow}
          </p>
          <h2 id="letter-title" className="section-title">
            {letter.title}
          </h2>
          <GoldDivider />
          <p className="section-sub">
            Some feelings are too quiet for ordinary conversation. So I wrote them down,
            folded them carefully, and sealed them for you.
          </p>
        </header>

        <div className={`letter-grid ${opened ? 'is-open' : ''}`}>
          <div className="envelope-column">
            <button
              type="button"
              className="envelope-shell"
              onClick={opened ? readAgain : openLetter}
              aria-expanded={opened}
              aria-label={opened ? 'Read the letter again' : 'Open the sealed letter'}
            >
              <span className="envelope-shadow" aria-hidden="true" />
              <span className={`envelope ${opened ? 'is-open' : ''}`}>
                <span className="envelope-back" aria-hidden="true" />
                <span className="envelope-paper-peek" aria-hidden="true" />
                <span className="envelope-front" aria-hidden="true" />
                <span className="envelope-flap" aria-hidden="true" />
                <span className="envelope-seal" aria-hidden="true">
                  <WaxSeal size={92} />
                </span>
                <span className="envelope-address" aria-hidden="true">
                  <span>To</span>
                  <strong>Ornella</strong>
                  <span>with all my heart</span>
                </span>
              </span>
              <span className="envelope-caption">
                {opened ? 'Open again, anytime' : 'Tap the envelope to unseal it'}
              </span>
            </button>

            <div className="envelope-actions">
              {!opened ? (
                <button type="button" className="btn btn-gold" onClick={openLetter}>
                  <Mail size={16} strokeWidth={1.6} aria-hidden="true" />
                  <span>Open My Letter</span>
                </button>
              ) : (
                <button type="button" className="btn btn-ghost" onClick={readAgain}>
                  <RotateCcw size={16} strokeWidth={1.6} aria-hidden="true" />
                  <span>Read My Letter Again</span>
                </button>
              )}
              <p className="envelope-note">
                Sealed with a golden wax heart, just like the old letters that mattered.
              </p>
            </div>
          </div>

          <div className="letter-column">
            <AnimatePresence mode="wait">
              {!opened ? (
                <motion.div
                  key="teaser"
                  className="letter-teaser"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20, transition: { duration: 0.3 } }}
                  transition={{ duration: 0.7, ease: 'easeOut' }}
                >
                  <div className="letter-teaser-frame">
                    <span className="letter-teaser-icon">
                      <Feather size={24} strokeWidth={1.2} aria-hidden="true" />
                    </span>
                    <p className="letter-teaser-eyebrow">A letter, waiting</p>
                    <p className="letter-teaser-copy">
                      There is something I have wanted to say in a way you could keep.
                      It is folded inside this envelope, and it is entirely yours.
                    </p>
                    <div className="letter-teaser-lines" aria-hidden="true">
                      <span />
                      <span />
                      <span />
                      <span className="short" />
                    </div>
                    <p className="letter-teaser-sign">With love, always</p>
                  </div>
                </motion.div>
              ) : (
                <motion.article
                  key="paper"
                  ref={paperRef}
                  className="letter-paper"
                  initial={{ opacity: 0, y: 60, rotateX: 9, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="letter-paper-inner">
                    <div className="letter-topline" aria-hidden="true">
                      <span />
                      <Heart size={14} strokeWidth={1.2} />
                      <span />
                    </div>

                    <motion.p
                      className="letter-greeting"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.15, duration: 0.8 }}
                    >
                      {letter.greeting}
                    </motion.p>

                    <motion.div
                      key={replayKey}
                      className="letter-body"
                      variants={container}
                      initial="hidden"
                      animate="visible"
                    >
                      {letter.paragraphs.map((paragraph, index) => (
                        <motion.p key={index} variants={item}>
                          {paragraph}
                        </motion.p>
                      ))}

                      <motion.p className="letter-affirm-intro" variants={item}>
                        {letter.affirmationIntro}
                      </motion.p>

                      <div className="letter-affirmations">
                        {letter.affirmations.map((affirmation) => (
                          <motion.p key={affirmation} className="affirmation" variants={item}>
                            <Sparkles size={14} strokeWidth={1.4} aria-hidden="true" />
                            <span>{affirmation}</span>
                          </motion.p>
                        ))}
                      </div>

                      <motion.p variants={item}>{letter.closing}</motion.p>
                      <motion.p className="letter-holiday" variants={item}>
                        {letter.holiday}
                      </motion.p>
                    </motion.div>

                    <motion.div
                      className="letter-signoff"
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.4, duration: 0.9 }}
                    >
                      <p>{letter.signoff}</p>
                      <span className="signature">{recipient.signature}</span>
                      <span className="signature-rule" aria-hidden="true" />
                    </motion.div>

                    <button type="button" className="btn btn-gold letter-again" onClick={readAgain}>
                      <RotateCcw size={16} strokeWidth={1.6} aria-hidden="true" />
                      <span>Read My Letter Again</span>
                    </button>
                  </div>
                </motion.article>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

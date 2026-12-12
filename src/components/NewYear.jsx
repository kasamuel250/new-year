import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  CalendarDays,
  Clock3,
  Heart,
  PartyPopper,
  Sparkles,
  Star,
} from 'lucide-react'
import Fireworks from './Fireworks.jsx'
import { GoldDivider } from './Ornaments.jsx'
import { newYearMessage } from '../data/content.js'

const TARGET = new Date(2027, 0, 1, 0, 0, 0).getTime()

const confetti = Array.from({ length: 44 }, (_, index) => ({
  left: `${(index * 23.7 + 4) % 98}%`,
  delay: `${(index % 12) * 0.22}s`,
  duration: `${3.6 + ((index * 0.7) % 3.2)}s`,
  color: ['#d8b66a', '#fff8ec', '#a3263f', '#4f7a63', '#f3d795'][index % 5],
  rotate: `${(index * 47) % 360}deg`,
  size: 4 + (index % 4) * 2,
}))

function getRemaining() {
  const diff = Math.max(0, TARGET - Date.now())
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    done: diff === 0,
  }
}

export default function NewYear({ reducedMotion }) {
  const [time, setTime] = useState(getRemaining)
  const [celebrate, setCelebrate] = useState(0)

  useEffect(() => {
    const id = window.setInterval(() => setTime(getRemaining()), 1000)
    return () => window.clearInterval(id)
  }, [])

  const units = useMemo(
    () => [
      { label: 'Days', value: time.days },
      { label: 'Hours', value: time.hours },
      { label: 'Minutes', value: time.minutes },
      { label: 'Seconds', value: time.seconds },
    ],
    [time],
  )

  return (
    <section id="newyear" className="section newyear-section" aria-labelledby="newyear-title">
      <Fireworks active intensity="full" burstSignal={celebrate} reducedMotion={reducedMotion} />
      <div className="newyear-veil" aria-hidden="true" />

      {celebrate > 0 && (
        <div className="celebration-confetti" aria-hidden="true">
          {confetti.map((piece, index) => (
            <i
              key={index}
              style={{
                left: piece.left,
                background: piece.color,
                width: piece.size,
                height: piece.size * 1.8,
                animationDelay: piece.delay,
                animationDuration: piece.duration,
                transform: `rotate(${piece.rotate})`,
              }}
            />
          ))}
        </div>
      )}

      <div className="container newyear-inner">
        <header className="section-head newyear-head">
          <p className="eyebrow">
            <Star size={13} strokeWidth={1.4} aria-hidden="true" />
            {newYearMessage.eyebrow}
          </p>
          <motion.h2
            id="newyear-title"
            className="newyear-title"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            Happy New Year 2027,
            <span className="newyear-name">Ornella!</span>
          </motion.h2>
          <GoldDivider />
          <p className="section-sub">
            The countdown is running, but the celebration belongs entirely to you.
          </p>
        </header>

        <div className="countdown" role="timer" aria-label="Countdown to January 1, 2027">
          {units.map((unit) => (
            <div key={unit.label} className="countdown-unit">
              <span className="countdown-value">
                {String(unit.value).padStart(2, '0')}
              </span>
              <span className="countdown-label">{unit.label}</span>
            </div>
          ))}
        </div>

        <div className="newyear-actions">
          <button
            type="button"
            className="btn btn-gold"
            onClick={() => setCelebrate((value) => value + 1)}
          >
            <PartyPopper size={17} strokeWidth={1.6} aria-hidden="true" />
            <span>Celebrate 2027</span>
          </button>
          <a href="#wishes" className="btn btn-ghost">
            <Sparkles size={16} strokeWidth={1.6} aria-hidden="true" />
            <span>Make a Wish For 2027</span>
            <ArrowRight size={15} strokeWidth={1.6} aria-hidden="true" />
          </a>
        </div>

        <motion.article
          className="newyear-letter glass-card"
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="newyear-letter-top">
            <span className="newyear-seal" aria-hidden="true">
              <CalendarDays size={18} strokeWidth={1.4} />
            </span>
            <span className="newyear-letter-meta">
              <Clock3 size={13} strokeWidth={1.4} aria-hidden="true" />
              January 1, 2027
            </span>
          </div>

          <p className="newyear-greeting">{newYearMessage.greeting}</p>
          {newYearMessage.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p className="newyear-closing">{newYearMessage.closing}</p>
          <div className="newyear-sign">
            <Heart size={14} strokeWidth={1.4} aria-hidden="true" />
            <span>With hope, and all my love</span>
          </div>
        </motion.article>
      </div>
    </section>
  )
}

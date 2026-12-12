import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowRight, Gift, Sparkles } from 'lucide-react'
import ThreeGift from './ThreeGift.jsx'
import { TreeLineArt } from './Ornaments.jsx'
import { intro, recipient } from '../data/content.js'

const stars = Array.from({ length: 26 }, (_, index) => ({
  left: `${(index * 37.7 + 9) % 96}%`,
  top: `${(index * 53.3 + 6) % 86}%`,
  size: index % 5 === 0 ? 3 : index % 3 === 0 ? 2 : 1.4,
  delay: `${(index * 0.37) % 4}s`,
  duration: `${3.4 + ((index * 0.8) % 3)}s`,
}))

export default function Intro({ leaving, onEnter, reducedMotion }) {
  const [opening, setOpening] = useState(false)
  const timerRef = useRef(null)
  const openingRef = useRef(false)

  const handleOpen = useCallback(() => {
    if (openingRef.current) return
    openingRef.current = true
    setOpening(true)
    timerRef.current = window.setTimeout(
      () => onEnter?.(),
      reducedMotion ? 700 : 2400,
    )
  }, [onEnter, reducedMotion])

  const handleGiftActivate = useCallback(() => {
    handleOpen()
  }, [handleOpen])

  useEffect(() => {
    return () => window.clearTimeout(timerRef.current)
  }, [])

  return (
    <div
      className={`intro-screen ${opening ? 'is-opening' : ''} ${leaving ? 'is-leaving' : ''}`}
    >
      <div className="intro-aurora" aria-hidden="true" />
      <div className="intro-vignette" aria-hidden="true" />

      <div className="intro-stars" aria-hidden="true">
        {stars.map((star, index) => (
          <span
            key={index}
            style={{
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
              animationDelay: star.delay,
              animationDuration: star.duration,
            }}
          />
        ))}
      </div>

      <div className="intro-lights" aria-hidden="true">
        {Array.from({ length: 18 }, (_, index) => (
          <span key={index} style={{ animationDelay: `${(index * 0.23) % 3}s` }} />
        ))}
      </div>

      <div className="intro-tree intro-tree-left" aria-hidden="true">
        <TreeLineArt />
      </div>
      <div className="intro-tree intro-tree-right" aria-hidden="true">
        <TreeLineArt />
      </div>

      <div className="intro-halo" aria-hidden="true">
        <span className="halo-ring halo-ring-1" />
        <span className="halo-ring halo-ring-2" />
        <span className="halo-ring halo-ring-3" />
      </div>

      <div className="intro-content">
        <p className="eyebrow intro-eyebrow">
          <Sparkles size={13} strokeWidth={1.4} aria-hidden="true" />
          {intro.eyebrow}
        </p>

        <h1 className="intro-title">
          <span className="intro-title-lead">{intro.titleLead}</span>
          <span className="intro-name">{recipient.fullName}</span>
        </h1>

        <p className="intro-quote">&ldquo;{intro.quote}&rdquo;</p>

        <button
          type="button"
          className="gift-stage"
          onClick={handleOpen}
          aria-label="Open your Christmas surprise"
          disabled={opening}
        >
          <span className="gift-stage-glow" aria-hidden="true" />
          <ThreeGift
            opening={opening}
            reducedMotion={reducedMotion}
            onActivate={handleGiftActivate}
          />
          <span className="gift-stage-orbit" aria-hidden="true">
            <span className="gift-orbit-dot" />
          </span>
        </button>

        <button
          type="button"
          className="btn btn-gold intro-cta"
          onClick={handleOpen}
          disabled={opening}
        >
          <Gift size={17} strokeWidth={1.6} aria-hidden="true" />
          <span>{opening ? 'A little magic is unfolding' : intro.button}</span>
          <ArrowRight size={16} strokeWidth={1.7} aria-hidden="true" />
        </button>

        <p className="intro-hint">{intro.hint}</p>
      </div>

      <div className="intro-footer">
        <span>Christmas 2026</span>
        <i aria-hidden="true" />
        <span>New Year 2027</span>
      </div>
    </div>
  )
}

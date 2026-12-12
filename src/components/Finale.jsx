import { ArrowUp, Heart, Sparkles } from 'lucide-react'
import Fireworks from './Fireworks.jsx'
import { GoldDivider } from './Ornaments.jsx'
import { finale, recipient } from '../data/content.js'

export default function Finale({ reducedMotion }) {
  const backToTop = () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })
  }

  return (
    <section id="finale" className="section finale-section" aria-labelledby="finale-title">
      <Fireworks active intensity="soft" burstSignal={0} reducedMotion={reducedMotion} />
      <div className="finale-veil" aria-hidden="true" />
      <div className="finale-halo" aria-hidden="true">
        <span />
        <span />
      </div>

      <div className="container finale-inner">
        <div className="finale-heart" aria-hidden="true">
          <svg viewBox="0 0 200 200" className="heart-svg">
            <defs>
              <linearGradient id="heartGold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f6e0b3" />
                <stop offset="45%" stopColor="#d8b66a" />
                <stop offset="100%" stopColor="#a3263f" />
              </linearGradient>
              <radialGradient id="heartFill" cx="50%" cy="40%" r="60%">
                <stop offset="0%" stopColor="rgba(216,182,106,0.34)" />
                <stop offset="70%" stopColor="rgba(109,20,40,0.18)" />
                <stop offset="100%" stopColor="rgba(9,10,18,0)" />
              </radialGradient>
            </defs>
            <path
              className="heart-fill"
              d="M100 170C60 140 18 108 18 72 18 44 40 24 66 24 82 24 94 33 100 46 106 33 118 24 134 24 160 24 182 44 182 72 182 108 140 140 100 170Z"
              fill="url(#heartFill)"
            />
            <path
              className="heart-outline"
              d="M100 170C60 140 18 108 18 72 18 44 40 24 66 24 82 24 94 33 100 46 106 33 118 24 134 24 160 24 182 44 182 72 182 108 140 140 100 170Z"
              fill="none"
              stroke="url(#heartGold)"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              className="heart-inner"
              d="M100 148C72 126 46 104 46 80 46 62 59 50 74 50 86 50 95 57 100 68 105 57 114 50 126 50 141 50 154 62 154 80 154 104 128 126 100 148Z"
              fill="none"
              stroke="rgba(216,182,106,0.35)"
              strokeWidth="0.8"
              strokeDasharray="2 5"
            />
          </svg>
          <span className="heart-spark heart-spark-a">
            <Sparkles size={16} strokeWidth={1.2} />
          </span>
          <span className="heart-spark heart-spark-b">
            <Sparkles size={11} strokeWidth={1.2} />
          </span>
        </div>

        <p className="eyebrow finale-eyebrow">{finale.eyebrow}</p>
        <h2 id="finale-title" className="finale-to">
          {finale.to}
        </h2>
        <p className="finale-thanks">{finale.thanks}</p>

        <GoldDivider />

        <p className="finale-season">{finale.season}</p>
        <p className="finale-made">
          <Heart size={13} strokeWidth={1.5} aria-hidden="true" />
          {finale.made}
        </p>

        <span className="signature finale-signature">{recipient.signature}</span>
        <span className="finale-signature-note">{recipient.signatureLabel}</span>

        <div className="finale-actions">
          <a href="#letter" className="btn btn-ghost">
            <Heart size={15} strokeWidth={1.6} aria-hidden="true" />
            <span>Read the Letter Once More</span>
          </a>
          <button type="button" className="btn btn-gold" onClick={backToTop}>
            <ArrowUp size={16} strokeWidth={1.6} aria-hidden="true" />
            <span>Back to the Beginning</span>
          </button>
        </div>

        <div className="finale-footer">
          <span className="finale-monogram" aria-hidden="true">O</span>
          <p>Dedicated entirely to {recipient.fullName}</p>
          <p className="finale-footer-small">
            A private gift, made by hand and heart. Christmas 2026 and New Year 2027.
          </p>
        </div>
      </div>
    </section>
  )
}

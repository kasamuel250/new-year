import { ArrowDown, Gift, Heart, Snowflake, Sparkles, Star } from 'lucide-react'
import { GoldDivider } from './Ornaments.jsx'
import { recipient } from '../data/content.js'

export default function Hero() {
  return (
    <section id="home" className="section hero" aria-labelledby="hero-title">
      <div className="section-glow hero-glow-a" aria-hidden="true" />
      <div className="section-glow hero-glow-b" aria-hidden="true" />
      <div className="hero-ornament hero-ornament-a" aria-hidden="true">
        <Star size={22} strokeWidth={0.9} />
      </div>
      <div className="hero-ornament hero-ornament-b" aria-hidden="true">
        <Snowflake size={26} strokeWidth={0.8} />
      </div>
      <div className="hero-ornament hero-ornament-c" aria-hidden="true">
        <Heart size={20} strokeWidth={0.9} />
      </div>

      <div className="container hero-inner">
        <p className="eyebrow hero-eyebrow">
          <Sparkles size={13} strokeWidth={1.4} aria-hidden="true" />
          Christmas 2026, For {recipient.firstName}
        </p>

        <h1 id="hero-title" className="hero-title">
          A little world made
          <span className="hero-title-script">beautiful</span>
          because of you.
        </h1>

        <GoldDivider className="reveal" />

        <p className="hero-sub reveal">
          This is your quiet corner of the season, {recipient.firstName} — a letter,
          a few memories, a little magic, and a whole heart behind every detail.
        </p>

        <div className="hero-actions reveal">
          <a href="#letter" className="btn btn-gold">
            <Heart size={16} strokeWidth={1.6} aria-hidden="true" />
            <span>Read My Letter</span>
          </a>
          <a href="#gift" className="btn btn-ghost">
            <Gift size={16} strokeWidth={1.6} aria-hidden="true" />
            <span>Open Your Secret Gift</span>
          </a>
        </div>

        <div className="hero-meta reveal">
          <span>Made with intention</span>
          <i aria-hidden="true" />
          <span>Every detail, for you</span>
        </div>
      </div>

      <a href="#letter" className="scroll-cue" aria-label="Scroll to your letter">
        <span className="scroll-cue-line" aria-hidden="true" />
        <ArrowDown size={15} strokeWidth={1.5} aria-hidden="true" />
        <span>Scroll gently</span>
      </a>
    </section>
  )
}

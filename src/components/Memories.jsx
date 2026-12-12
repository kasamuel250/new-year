import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Expand,
  Gift,
  Heart,
  Moon,
  Snowflake,
  Sparkles,
  Sun,
  X,
} from 'lucide-react'
import { GoldDivider } from './Ornaments.jsx'
import { memories } from '../data/content.js'

const artIcons = {
  sparkles: Sparkles,
  sun: Sun,
  heart: Heart,
  moon: Moon,
  snowflake: Snowflake,
  gift: Gift,
}

function MemoryArt({ memory, large = false }) {
  const Icon = artIcons[memory.icon] || Sparkles
  return (
    <div
      className={`memory-art ${large ? 'is-large' : ''}`}
      style={{
        '--art-a': memory.palette[0],
        '--art-b': memory.palette[1],
        '--art-c': memory.palette[2],
      }}
      aria-hidden="true"
    >
      <span className="memory-art-orb memory-art-orb-a" />
      <span className="memory-art-orb memory-art-orb-b" />
      <span className="memory-art-grid" />
      <span className="memory-art-arch" />
      <span className="memory-art-icon">
        <Icon size={large ? 68 : 42} strokeWidth={0.9} />
      </span>
      <span className="memory-art-stars">
        <Sparkles size={12} strokeWidth={1} />
        <Sparkles size={9} strokeWidth={1} />
      </span>
      <span className="memory-art-badge">{memory.note}</span>
    </div>
  )
}

export default function Memories() {
  const [activeIndex, setActiveIndex] = useState(null)
  const closeRef = useRef(null)
  const isOpen = activeIndex !== null

  const close = useCallback(() => setActiveIndex(null), [])
  const next = useCallback(() => {
    setActiveIndex((index) => (index === null ? null : (index + 1) % memories.length))
  }, [])
  const previous = useCallback(() => {
    setActiveIndex((index) =>
      index === null ? null : (index - 1 + memories.length) % memories.length,
    )
  }, [])

  useEffect(() => {
    if (!isOpen) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = (event) => {
      if (event.key === 'Escape') close()
      if (event.key === 'ArrowRight') next()
      if (event.key === 'ArrowLeft') previous()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [close, isOpen, next, previous])

  const active = isOpen ? memories[activeIndex] : null

  return (
    <section id="memories" className="section memories-section" aria-labelledby="memories-title">
      <div className="section-glow memories-glow" aria-hidden="true" />
      <div className="container">
        <header className="section-head reveal">
          <p className="eyebrow">
            <Camera size={13} strokeWidth={1.4} aria-hidden="true" />
            Photographs, Kept Close
          </p>
          <h2 id="memories-title" className="section-title">
            Our Little World of <span className="script-accent">Memories</span>
          </h2>
          <GoldDivider />
          <p className="section-sub">
            A handful of moments I hold dear, each one framed in gold and kept close
            to my heart.
          </p>
        </header>

        <div className="memory-grid">
          {memories.map((memory, index) => (
            <button
              type="button"
              key={memory.id}
              className={`memory-card reveal memory-card-${index + 1}`}
              onClick={() => setActiveIndex(index)}
              aria-label={`View ${memory.title}`}
            >
              <div className="memory-media">
                <MemoryArt memory={memory} />
                {memory.src && (
                  <img
                    src={memory.src}
                    alt={memory.title}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                    onError={(event) => {
                      event.currentTarget.classList.add('is-broken')
                    }}
                  />
                )}
                <span className="memory-card-overlay" aria-hidden="true" />
                <span className="memory-expand" aria-hidden="true">
                  <Expand size={16} strokeWidth={1.5} />
                </span>
              </div>
              <div className="memory-card-body">
                <div>
                  <h3>{memory.title}</h3>
                  <p>{memory.caption}</p>
                </div>
                <span className="memory-number" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
            </button>
          ))}
        </div>

        <p className="memory-footnote reveal">
          <Camera size={14} strokeWidth={1.4} aria-hidden="true" />
          Every photograph here is a moment I am grateful to share with you.
        </p>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`${active.title}, memory viewer`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={close}
          >
            <div
              className="lightbox-panel"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                ref={closeRef}
                type="button"
                className="lightbox-close"
                onClick={close}
                aria-label="Close viewer"
              >
                <X size={20} strokeWidth={1.5} aria-hidden="true" />
              </button>

              <div className={`lightbox-media ${active.src ? 'has-image' : 'has-art'}`}>
                <MemoryArt memory={active} large />
                {active.src && (
                  <img
                    src={active.src}
                    alt={active.title}
                    decoding="async"
                    onError={(event) => {
                      event.currentTarget.classList.add('is-broken')
                      event.currentTarget.parentElement?.classList.add('has-art')
                    }}
                  />
                )}
              </div>

              <div className="lightbox-info">
                <div>
                  <p className="lightbox-counter">
                    {String(activeIndex + 1).padStart(2, '0')} / {String(memories.length).padStart(2, '0')}
                  </p>
                  <h3>{active.title}</h3>
                  <p>{active.caption}</p>
                  <span className="lightbox-note">{active.note}</span>
                </div>
                <div className="lightbox-nav">
                  <button type="button" onClick={previous} aria-label="Previous memory">
                    <ChevronLeft size={20} strokeWidth={1.5} aria-hidden="true" />
                  </button>
                  <button type="button" onClick={next} aria-label="Next memory">
                    <ChevronRight size={20} strokeWidth={1.5} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

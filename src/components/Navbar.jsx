import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Gift,
  Heart,
  House,
  Images,
  Menu,
  Sparkles,
  TreePine,
  X,
} from 'lucide-react'

const links = [
  { id: 'home', label: 'Home', icon: House },
  { id: 'letter', label: 'My Letter', icon: Heart },
  { id: 'memories', label: 'Memories', icon: Images },
  { id: 'christmas', label: 'Christmas', icon: TreePine },
  { id: 'newyear', label: 'New Year', icon: Sparkles },
  { id: 'finale', label: 'Final Surprise', icon: Gift },
]

export default function Navbar({ entered }) {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (!entered) return undefined

    const sections = Array.from(document.querySelectorAll('main section[id]'))
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-42% 0px -48% 0px', threshold: 0 },
    )
    sections.forEach((section) => observer.observe(section))

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const ratio = max > 0 ? window.scrollY / max : 0
      setProgress(Math.min(1, Math.max(0, ratio)))
      setScrolled(window.scrollY > 40)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [entered])

  useEffect(() => {
    document.body.classList.toggle('nav-open', open)
    return () => document.body.classList.remove('nav-open')
  }, [open])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  if (!entered) return null

  return (
    <header className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="nav-progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>
      <div className="nav-inner">
        <a href="#home" className="brand" aria-label="Ornella, Christmas 2026, go home">
          <span className="brand-mark" aria-hidden="true">
            <span>O</span>
          </span>
          <span className="brand-text">
            <strong>Ornella</strong>
            <em>Christmas 2026</em>
          </span>
        </a>

        <nav className="nav-links" aria-label="Main navigation">
          {links.map((link) => {
            const Icon = link.icon
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`nav-link ${active === link.id ? 'is-active' : ''}`}
                aria-current={active === link.id ? 'page' : undefined}
              >
                <Icon size={15} strokeWidth={1.6} aria-hidden="true" />
                <span>{link.label}</span>
              </a>
            )
          })}
        </nav>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={21} strokeWidth={1.6} /> : <Menu size={21} strokeWidth={1.6} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.32, ease: 'easeOut' }}
          >
            <nav aria-label="Mobile navigation">
              {links.map((link, index) => {
                const Icon = link.icon
                return (
                  <motion.a
                    key={link.id}
                    href={`#${link.id}`}
                    className={`mobile-link ${active === link.id ? 'is-active' : ''}`}
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * index + 0.05, duration: 0.3 }}
                  >
                    <span className="mobile-link-icon">
                      <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <span>{link.label}</span>
                  </motion.a>
                )
              })}
            </nav>
            <p className="mobile-menu-note">Made with love, just for you.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

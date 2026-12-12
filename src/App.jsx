import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { MusicProvider } from './context/MusicContext.jsx'
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion.js'
import { useReveal } from './hooks/useReveal.js'
import Loader from './components/Loader.jsx'
import CustomCursor from './components/CustomCursor.jsx'
import ParticleField from './components/ParticleField.jsx'
import Intro from './components/Intro.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Letter from './components/Letter.jsx'
import Memories from './components/Memories.jsx'
import SecretGift from './components/SecretGift.jsx'
import Wishes from './components/Wishes.jsx'
import ChristmasWorld from './components/ChristmasWorld.jsx'
import NewYear from './components/NewYear.jsx'
import Finale from './components/Finale.jsx'
import MusicDock from './components/MusicDock.jsx'

export default function App() {
  const reducedMotion = usePrefersReducedMotion()
  const [loading, setLoading] = useState(true)
  const [entered, setEntered] = useState(false)
  const [introMounted, setIntroMounted] = useState(true)
  const introTimer = useRef(null)

  useEffect(() => {
    const duration = reducedMotion ? 800 : 1900
    const timer = window.setTimeout(() => setLoading(false), duration)
    return () => window.clearTimeout(timer)
  }, [reducedMotion])

  useEffect(() => {
    document.body.classList.toggle('is-locked', !entered)
    return () => document.body.classList.remove('is-locked')
  }, [entered])

  useEffect(() => {
    return () => window.clearTimeout(introTimer.current)
  }, [])

  const handleEnter = useCallback(() => {
    setEntered(true)
    window.clearTimeout(introTimer.current)
    introTimer.current = window.setTimeout(
      () => setIntroMounted(false),
      reducedMotion ? 500 : 1250,
    )
  }, [reducedMotion])

  useReveal(entered, reducedMotion)

  return (
    <MusicProvider>
      <div className="app">
        <a className="skip-link" href="#main">
          Skip to the experience
        </a>

        <ParticleField reducedMotion={reducedMotion} />
        <div className="site-grain" aria-hidden="true" />
        <CustomCursor />

        <AnimatePresence>{loading && <Loader key="loader" />}</AnimatePresence>

        {introMounted && (
          <Intro
            leaving={entered}
            onEnter={handleEnter}
            reducedMotion={reducedMotion}
          />
        )}

        <Navbar entered={entered} />

        {entered && (
          <main id="main" className="site">
            <Hero />
            <Letter />
            <Memories />
            <SecretGift />
            <Wishes />
            <ChristmasWorld reducedMotion={reducedMotion} />
            <NewYear reducedMotion={reducedMotion} />
            <Finale reducedMotion={reducedMotion} />
          </main>
        )}

        <MusicDock entered={entered} />
      </div>
    </MusicProvider>
  )
}

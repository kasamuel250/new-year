import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'

const MusicContext = createContext(null)

const STEP = 0.36
const STEPS_PER_BAR = 8
const PROGRESSION = [
  { notes: [60, 64, 67, 71], bass: 36 },
  { notes: [57, 60, 64, 67], bass: 33 },
  { notes: [53, 57, 60, 64], bass: 29 },
  { notes: [55, 59, 62, 65], bass: 31 },
]
const MELODY = [
  72, null, 76, 79, null, 76, 74, null,
  69, null, 72, 76, null, 79, 76, null,
  77, null, 72, 69, null, 72, 77, 81,
  79, null, 74, 71, null, 67, 71, 74,
]

const midiToFrequency = (note) => 440 * Math.pow(2, (note - 69) / 12)

function ease(value) {
  return value
}

export function MusicProvider({ children }) {
  const [playing, setPlaying] = useState(false)
  const [volume, setVolumeState] = useState(0.55)
  const [muted, setMutedState] = useState(false)

  const contextRef = useRef(null)
  const masterRef = useRef(null)
  const timerRef = useRef(null)
  const stepRef = useRef(0)
  const nextTimeRef = useRef(0)
  const playingRef = useRef(false)
  const volumeRef = useRef(0.55)
  const mutedRef = useRef(false)
  const [ready, setReady] = useState(false)

  const targetGain = useCallback(() => {
    if (mutedRef.current) return 0
    return ease(volumeRef.current) * 0.62
  }, [])

  const applyGain = useCallback(
    (ramp = 1.1) => {
      const ctx = contextRef.current
      const master = masterRef.current
      if (!ctx || !master) return
      const now = ctx.currentTime
      master.gain.cancelScheduledValues(now)
      master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), now)
      master.gain.linearRampToValueAtTime(targetGain(), now + ramp)
    },
    [targetGain],
  )

  const ensureAudio = useCallback(() => {
    if (contextRef.current) return contextRef.current
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return null

    const ctx = new AudioCtx()
    const master = ctx.createGain()
    master.gain.value = 0.0001
    const compressor = ctx.createDynamicsCompressor()
    compressor.threshold.value = -22
    compressor.knee.value = 20
    compressor.ratio.value = 3

    const delay = ctx.createDelay(1.5)
    delay.delayTime.value = 0.44
    const feedback = ctx.createGain()
    feedback.gain.value = 0.26
    const wet = ctx.createGain()
    wet.gain.value = 0.22

    master.connect(delay)
    delay.connect(feedback)
    feedback.connect(delay)
    delay.connect(wet)
    wet.connect(compressor)
    master.connect(compressor)
    compressor.connect(ctx.destination)

    contextRef.current = ctx
    masterRef.current = master
    setReady(true)
    return ctx
  }, [])

  const schedulePad = useCallback((ctx, frequency, time, duration) => {
    const master = masterRef.current
    if (!master) return
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.value = frequency
    gain.gain.setValueAtTime(0.0001, time)
    gain.gain.linearRampToValueAtTime(0.042, time + 0.7)
    gain.gain.exponentialRampToValueAtTime(0.0001, time + duration)
    osc.connect(gain)
    gain.connect(master)
    osc.start(time)
    osc.stop(time + duration + 0.1)
  }, [])

  const scheduleBass = useCallback((ctx, frequency, time, duration) => {
    const master = masterRef.current
    if (!master) return
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'triangle'
    osc.frequency.value = frequency
    gain.gain.setValueAtTime(0.0001, time)
    gain.gain.linearRampToValueAtTime(0.05, time + 0.3)
    gain.gain.exponentialRampToValueAtTime(0.0001, time + duration)
    osc.connect(gain)
    gain.connect(master)
    osc.start(time)
    osc.stop(time + duration + 0.1)
  }, [])

  const schedulePluck = useCallback((ctx, frequency, time) => {
    const master = masterRef.current
    if (!master) return
    const body = ctx.createOscillator()
    const shine = ctx.createOscillator()
    const gain = ctx.createGain()
    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 3200

    body.type = 'triangle'
    body.frequency.value = frequency
    shine.type = 'sine'
    shine.frequency.value = frequency * 2

    gain.gain.setValueAtTime(0.0001, time)
    gain.gain.linearRampToValueAtTime(0.11, time + 0.015)
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 1.5)

    body.connect(filter)
    shine.connect(filter)
    filter.connect(gain)
    gain.connect(master)
    body.start(time)
    shine.start(time)
    body.stop(time + 1.6)
    shine.stop(time + 1.6)
  }, [])

  const scheduleStep = useCallback(
    (step, time) => {
      const ctx = contextRef.current
      if (!ctx) return
      const bar = Math.floor(step / STEPS_PER_BAR) % PROGRESSION.length
      const inBar = step % STEPS_PER_BAR
      const chord = PROGRESSION[bar]

      if (inBar === 0) {
        chord.notes.forEach((note, index) => {
          schedulePad(ctx, midiToFrequency(note), time + index * 0.03, STEP * STEPS_PER_BAR * 1.2)
        })
        scheduleBass(ctx, midiToFrequency(chord.bass), time, STEP * STEPS_PER_BAR)
      }

      const melody = MELODY[step % MELODY.length]
      if (melody) schedulePluck(ctx, midiToFrequency(melody), time)
    },
    [scheduleBass, schedulePad, schedulePluck],
  )

  const pump = useCallback(() => {
    const ctx = contextRef.current
    if (!ctx || !playingRef.current) return
    while (nextTimeRef.current < ctx.currentTime + 0.5) {
      scheduleStep(stepRef.current, nextTimeRef.current)
      nextTimeRef.current += STEP
      stepRef.current = (stepRef.current + 1) % 64
    }
  }, [scheduleStep])

  const play = useCallback(async () => {
    if (playingRef.current) return
    const ctx = ensureAudio()
    if (!ctx) return
    await ctx.resume()
    playingRef.current = true
    setPlaying(true)
    stepRef.current = 0
    nextTimeRef.current = ctx.currentTime + 0.12
    applyGain(1.4)
    pump()
    window.clearInterval(timerRef.current)
    timerRef.current = window.setInterval(pump, 140)
  }, [applyGain, ensureAudio, pump])

  const pause = useCallback(() => {
    const ctx = contextRef.current
    if (!ctx) return
    playingRef.current = false
    setPlaying(false)
    window.clearInterval(timerRef.current)
    timerRef.current = null
    const now = ctx.currentTime
    const master = masterRef.current
    if (master) {
      master.gain.cancelScheduledValues(now)
      master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), now)
      master.gain.linearRampToValueAtTime(0.0001, now + 0.7)
    }
  }, [])

  const toggle = useCallback(() => {
    if (playingRef.current) pause()
    else play()
  }, [pause, play])

  const setVolume = useCallback(
    (next) => {
      const clamped = Math.min(1, Math.max(0, next))
      volumeRef.current = clamped
      setVolumeState(clamped)
      if (playingRef.current) applyGain(0.25)
    },
    [applyGain],
  )

  const setMuted = useCallback(
    (next) => {
      const value = typeof next === 'boolean' ? next : !mutedRef.current
      mutedRef.current = value
      setMutedState(value)
      if (playingRef.current) applyGain(0.35)
    },
    [applyGain],
  )

  useEffect(() => {
    return () => {
      window.clearInterval(timerRef.current)
      const ctx = contextRef.current
      if (ctx && ctx.state !== 'closed') ctx.close()
      contextRef.current = null
      masterRef.current = null
    }
  }, [])

  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden && playingRef.current) pause()
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [pause])

  const value = useMemo(
    () => ({
      playing,
      muted,
      volume,
      ready,
      play,
      pause,
      toggle,
      setVolume,
      setMuted,
    }),
    [muted, pause, play, playing, ready, setMuted, setVolume, toggle, volume],
  )

  return <MusicContext.Provider value={value}>{children}</MusicContext.Provider>
}

export function useMusic() {
  const context = useContext(MusicContext)
  if (!context) throw new Error('useMusic must be used inside MusicProvider')
  return context
}

import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useReveal(enabled, reducedMotion) {
  useEffect(() => {
    if (!enabled || reducedMotion) return undefined

    const ctx = gsap.context(() => {
      const elements = gsap.utils.toArray('.reveal')
      elements.forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: 46 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 1.05,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: element,
              start: 'top 88%',
              once: true,
            },
          },
        )
      })
    })

    const id = window.setTimeout(() => ScrollTrigger.refresh(), 400)
    return () => {
      window.clearTimeout(id)
      ctx.revert()
    }
  }, [enabled, reducedMotion])
}

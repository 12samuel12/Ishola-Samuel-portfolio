import { useEffect } from 'react'

/**
 * Observes elements with `[data-reveal]` and reveals them sequentially as the user scrolls.
 */
export function useScrollReveal() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('[data-reveal]'))
    if (elements.length === 0) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const revealElement = (element) => {
      if (element.getAttribute('data-revealed') === 'true') return
      element.setAttribute('data-revealed', 'true')

      if (reducedMotion) {
        element.setAttribute('data-reveal-settled', 'true')
        return
      }

      const rawDelay = getComputedStyle(element).getPropertyValue('--reveal-delay').trim()
      const delayMs = Number.parseFloat(rawDelay) || 0

      const settle = () => element.setAttribute('data-reveal-settled', 'true')
      const timerId = window.setTimeout(settle, delayMs + 700)

      element.addEventListener(
        'transitionend',
        (event) => {
          if (event.target === element && event.propertyName === 'opacity') {
            window.clearTimeout(timerId)
            settle()
          }
        },
        { once: true }
      )
    }

    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      elements.forEach(revealElement)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight * 0.92) {
            revealElement(entry.target)
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -36px 0px',
      }
    )

    elements.forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [])
}

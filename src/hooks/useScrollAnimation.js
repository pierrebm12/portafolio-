// ─────────────────────────────────────────────
//  src/hooks/useScrollAnimation.js
//  Registers IntersectionObserver for all
//  fade-* elements and .skill-fill bars
// ─────────────────────────────────────────────
import { useEffect } from 'react'

export function useScrollAnimation() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const el = entry.target
          el.classList.add('is-visible')

          // Animate skill bars if present inside the revealed element
          el.querySelectorAll('.skill-fill[data-w]').forEach((bar) => {
            setTimeout(() => { bar.style.width = bar.dataset.w }, 300)
          })

          observer.unobserve(el)
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )

    // Section-level fades
    document
      .querySelectorAll('.fade-up, .fade-left, .fade-right')
      .forEach((el) => observer.observe(el))

    // Staggered children (skill cards, contact items)
    document.querySelectorAll('.skill-item, .contact-item').forEach((el, i) => {
      el.classList.add('anim-child')
      el.style.transitionDelay = `${i * 0.08}s`
      observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])
}

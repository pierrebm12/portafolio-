// ─────────────────────────────────────────────
//  src/components/ui/Gallery.jsx
//  Leader-style horizontal slider
// ─────────────────────────────────────────────
import { useRef } from 'react'

export default function Gallery({ projects, CardComponent }) {
  const trackRef = useRef(null)
  const dotsRef  = useRef(null)
  const current  = useRef(0)

  const goTo = (idx) => {
    const track = trackRef.current
    if (!track) return
    const cards = track.querySelectorAll('.project-card')
    if (!cards.length) return
    const cardW   = cards[0].offsetWidth + 24 // gap = 1.5rem ≈ 24px
    const visible = window.innerWidth < 768 ? 1 : 3
    const max     = cards.length - visible
    current.current = Math.max(0, Math.min(idx, max))
    track.style.transform = `translateX(-${current.current * cardW}px)`
    dotsRef.current
      ?.querySelectorAll('.dot')
      .forEach((d, i) => d.classList.toggle('active', i === current.current))
  }

  const slide = (dir) => goTo(current.current + dir)

  return (
    <div className="leader-gallery">
      {/* Controls */}
      <div className="gallery-nav">
        <div className="gallery-dots" ref={dotsRef}>
          {projects.map((_, i) => (
            <button
              key={i}
              className={`dot${i === 0 ? ' active' : ''}`}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
        <div className="gallery-arrows">
          <button className="arrow-btn" onClick={() => slide(-1)}>←</button>
          <button className="arrow-btn" onClick={() => slide(1)}>→</button>
        </div>
      </div>

      {/* Track */}
      <div className="gallery-outer">
        <div className="gallery-track" ref={trackRef}>
          {projects.map((p) => (
            <CardComponent key={p.id} project={p} />
          ))}
        </div>
      </div>
    </div>
  )
}

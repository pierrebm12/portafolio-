// ─────────────────────────────────────────────
//  src/components/sections/MobileSection.jsx
// ─────────────────────────────────────────────
import Gallery     from '../ui/Gallery'
import MobileCard  from '../ui/MobileCard'
import { mobileProjects } from '../../data/projects'

export default function MobileSection() {
  return (
    <>
      <div className="cyber-divider">
        <span className="cyber-divider-icon">⬡ MOBILE ⬡</span>
      </div>

      <section id="mobile" className="tech-section">
        <div className="section-header fade-right">
          <div className="section-eyebrow">03 — Desarrollo</div>
          <h2 className="section-title">Apps <em>Móviles</em></h2>
          <div className="tech-label">React Native · iOS · Android</div>
        </div>

        <div className="fade-right">
          <Gallery projects={mobileProjects} CardComponent={MobileCard} />
        </div>
      </section>
    </>
  )
}

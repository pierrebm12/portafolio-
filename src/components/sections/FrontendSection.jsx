// ─────────────────────────────────────────────
//  src/components/sections/FrontendSection.jsx
// ─────────────────────────────────────────────
import Gallery      from '../ui/Gallery'
import ProjectCard  from '../ui/ProjectCard'
import { frontendProjects } from '../../data/projects'

export default function FrontendSection() {
  return (
    <>
      <div className="cyber-divider">
        <span className="cyber-divider-icon">⬡ FRONTEND ⬡</span>
      </div>

      <section id="frontend" className="tech-section">
        <div className="section-header fade-up">
          <div className="section-eyebrow">01 — Desarrollo</div>
          <h2 className="section-title"><em>Front</em>end</h2>
          <div className="tech-label">HTML · CSS · JavaScript · React · Tailwind</div>
        </div>

        <div className="fade-up">
          <Gallery projects={frontendProjects} CardComponent={ProjectCard} />
        </div>
      </section>
    </>
  )
}

// ─────────────────────────────────────────────
//  src/components/sections/BackendSection.jsx
// ─────────────────────────────────────────────
import Gallery     from '../ui/Gallery'
import ProjectCard from '../ui/ProjectCard'
import { backendProjects } from '../../data/projects'

export default function BackendSection() {
  return (
    <>
      <div className="cyber-divider">
        <span className="cyber-divider-icon">⬡ BACKEND ⬡</span>
      </div>

      <section id="backend" className="tech-section">
        <div className="section-header fade-left">
          <div className="section-eyebrow">02 — Desarrollo</div>
          <h2 className="section-title"><em>Back</em>end</h2>
          <div className="tech-label">Node.js · MySQL · REST API · Express</div>
        </div>

        <div className="fade-left">
          <Gallery projects={backendProjects} CardComponent={ProjectCard} />
        </div>
      </section>
    </>
  )
}

// ─────────────────────────────────────────────
//  src/components/sections/Skills.jsx
// ─────────────────────────────────────────────
import { skills } from '../../data/projects'

export default function Skills() {
  return (
    <>
      <div className="cyber-divider">
        <span className="cyber-divider-icon">⬡ SKILLS ⬡</span>
      </div>

      <section id="skills" className="skills-section">
        <div className="section-header fade-up">
          <div className="section-eyebrow">04 — Arsenal</div>
          <h2 className="section-title">
            Stack <em>Tecnológico</em>
          </h2>
        </div>

        <div className="skills-grid">
          {skills.map((s) => (
            <div key={s.name} className="skill-item">
              <div className="skill-icon">{s.icon}</div>
              <span className="skill-name">{s.name}</span>
              <span className="skill-level">{s.level}</span>
              <div className="skill-bar">
                <div
                  className="skill-fill"
                  data-w={s.w}
                  style={{ width: '0%' }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

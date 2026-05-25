// ─────────────────────────────────────────────
//  src/components/sections/Hero.jsx
// ─────────────────────────────────────────────
import '../../styles/Hero.css'

const tags  = ['React', 'React Native', 'JavaScript', 'Node.js', 'MySQL', 'Tailwind', 'HTML5', 'CSS3', 'REST API']
const stats = [['30+', 'Proyectos'], ['5+', 'Años exp.'], ['10+', 'Tecnologías']]

export default function Hero() {
  return (
    <section id="hero">
      <div className="hero-badge">✦ Portafolio Digital Studio ✦</div>

      <h1 className="hero-title">
        Dev<span className="accent">Tro</span>
        <br />
        <span className="soft">Studio</span>
      </h1>

      <p className="hero-sub">
        Construyendo experiencias digitales de alto impacto — desde interfaces
        que enamoran hasta arquitecturas que escalan.
      </p>

      <div className="hero-stats">
        {stats.map(([num, label]) => (
          <div key={label} className="stat">
            <span className="stat-num">{num}</span>
            <span className="stat-label">{label}</span>
          </div>
        ))}
      </div>

      <div className="hero-tags">
        {tags.map((t) => <span key={t} className="tag">{t}</span>)}
      </div>

      <div className="hero-scroll">
        <div className="scroll-line" />
        <span className="scroll-label">scroll</span>
      </div>
    </section>
  )
}

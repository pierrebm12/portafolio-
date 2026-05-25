// ─────────────────────────────────────────────
//  src/components/layout/Navbar.jsx
// ─────────────────────────────────────────────
import '../../styles/Navbar.css'

const links = ['frontend', 'backend', 'mobile', 'skills', 'contact']

export default function Navbar() {
  return (
    <nav className="dt-nav">
      <div className="dt-nav-logo">
        Dev<span>Tro</span>
      </div>

      <ul className="dt-nav-links">
        {links.map((s) => (
          <li key={s}>
            <a href={`#${s}`}>{s.charAt(0).toUpperCase() + s.slice(1)}</a>
          </li>
        ))}
      </ul>

      <a href="mailto:infodevtro@gmail.com?subject=Cotización&body=Quiero%20Cotizar%20Un%20Proyecto%20de%20{TuProyecto}" className="dt-nav-cta">Cotizar proyecto</a>
    </nav>
  )
}

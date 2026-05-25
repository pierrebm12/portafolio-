// ─────────────────────────────────────────────
//  src/components/sections/Contact.jsx
// ─────────────────────────────────────────────
const items = [
  ['📧', 'Email',     'infodevtro@gmail.com'],
  ['💼', 'LinkedIn',  '/in/jeanpierre-buitrago-879587359'],
  ['🐙', 'GitHub',    'https://github.com/pierrebm12'],
  ['📍', 'Ubicación', 'Colombia 🇨🇴'],
]

export default function Contact() {
  return (
    <>
      <div className="cyber-divider">
        <span className="cyber-divider-icon">⬡ CONTACTO ⬡</span>
      </div>

      <section id="contact">
        <div
          className="section-header fade-up"
          style={{ textAlign: 'center', padding: '0' }}
        >
          <div
            className="section-eyebrow"
            style={{ justifyContent: 'center' }}
          >
            05 — Conectemos
          </div>
          <h2 className="section-title">
            ¿Tienes un <em>proyecto</em>?
          </h2>
          <p
            style={{
              color: 'var(--dim)',
              maxWidth: '500px',
              margin: '1rem auto 0',
              fontSize: '0.95rem',
            }}
          >
            Cuéntame tu idea y la convertimos en una solución digital de alto impacto.
          </p>
        </div>

        <div className="contact-grid fade-up">
          {items.map(([icon, label, val]) => (
            <div key={label} className="contact-item">
              <div className="contact-icon">{icon}</div>
              <div className="contact-label">{label}</div>
              <div className="contact-value">{val}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

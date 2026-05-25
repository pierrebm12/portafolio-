// ─────────────────────────────────────────────
//  src/components/ui/ProjectCard.jsx
//  Card with mock browser preview (frontend / backend)
// ─────────────────────────────────────────────

function MockHeader() {
  return (
    <div className="mock-header">
      <div className="mock-dot" style={{ background: '#ff5f57' }} />
      <div className="mock-dot" style={{ background: '#febc2e' }} />
      <div className="mock-dot" style={{ background: '#28c840' }} />
    </div>
  )
}

function FrontendMock({ project: p }) {
  const isEcommerce = p.type === 'ecommerce'
  const isPortfolio = p.type === 'portfolio'

  if (isEcommerce) return (
    <div className="mock-body">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px', marginBottom: '5px' }}>
        <div style={{ height: '40px', background: 'rgba(0,255,136,0.1)', border: '1px solid rgba(0,255,136,0.2)', borderRadius: '2px' }} />
        <div style={{ height: '40px', background: 'rgba(0,245,255,0.08)', border: '1px solid rgba(0,245,255,0.15)', borderRadius: '2px' }} />
      </div>
      <div style={{ height: '5px', background: 'rgba(0,255,136,0.3)', borderRadius: '2px', marginBottom: '5px' }} />
      <div style={{ flex: 1, background: 'rgba(0,255,136,0.05)', border: '1px solid rgba(0,255,136,0.1)', borderRadius: '2px' }} />
    </div>
  )

  if (isPortfolio) return (
    <div className="mock-body">
      <div style={{ height: '60px', background: 'linear-gradient(90deg,rgba(255,107,43,0.3),rgba(255,200,0,0.2))', borderRadius: '2px', marginBottom: '6px' }} />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '4px', flex: 1 }}>
        <div style={{ background: 'rgba(255,107,43,0.12)', border: '1px solid rgba(255,107,43,0.2)', borderRadius: '2px' }} />
        <div style={{ background: 'rgba(255,107,43,0.08)', border: '1px solid rgba(255,107,43,0.15)', borderRadius: '2px' }} />
        <div style={{ background: 'rgba(255,107,43,0.05)', border: '1px solid rgba(255,107,43,0.1)',  borderRadius: '2px' }} />
      </div>
    </div>
  )

  // Default: dashboard / landing
  const isLanding = p.type === 'landing'
  if (isLanding) return (
    <div className="mock-body">
      <div style={{ height: '70px', background: 'linear-gradient(90deg,rgba(123,47,255,0.4),rgba(0,245,255,0.2))', borderRadius: '2px', marginBottom: '6px', display: 'flex', alignItems: 'center', padding: '0 12px', gap: '6px' }}>
        <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: 'rgba(123,47,255,0.6)' }} />
        <div style={{ flex: 1 }}>
          <div style={{ height: '6px', background: 'rgba(255,255,255,0.3)', borderRadius: '2px', width: '60%', marginBottom: '3px' }} />
          <div style={{ height: '4px', background: 'rgba(255,255,255,0.15)', borderRadius: '2px', width: '40%' }} />
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '4px', flex: 1 }}>
        <div style={{ background: 'rgba(123,47,255,0.15)', border: '1px solid rgba(123,47,255,0.2)', borderRadius: '2px' }} />
        <div style={{ background: 'rgba(0,245,255,0.08)',  border: '1px solid rgba(0,245,255,0.15)', borderRadius: '2px' }} />
        <div style={{ background: 'rgba(255,107,43,0.08)', border: '1px solid rgba(255,107,43,0.15)',borderRadius: '2px' }} />
      </div>
    </div>
  )

  // Dashboard default
  return (
    <div className="mock-body">
      <div className="mock-hero-bar" style={{ background: 'linear-gradient(90deg,rgba(0,245,255,0.3),rgba(123,47,255,0.2))', border: '1px solid rgba(0,245,255,0.2)' }} />
      <div className="mock-grid">
        <div className="mock-block" style={{ background: 'rgba(0,245,255,0.08)',  border: '1px solid rgba(0,245,255,0.15)' }} />
        <div className="mock-block" style={{ background: 'rgba(123,47,255,0.08)', border: '1px solid rgba(123,47,255,0.15)' }} />
        <div className="mock-block" style={{ background: 'rgba(0,245,255,0.05)',  border: '1px solid rgba(0,245,255,0.1)' }} />
        <div className="mock-block" style={{ background: 'rgba(0,255,136,0.05)',  border: '1px solid rgba(0,255,136,0.1)' }} />
      </div>
    </div>
  )
}

function TerminalMock({ project: p }) {
  return (
    <div className="mock-body" style={{ padding: '8px', fontFamily: "'Share Tech Mono',monospace" }}>
      <div style={{ fontSize: '7.5px', lineHeight: '1.6', color: p.terminalColor }}>
        {p.terminalLines.map((line, i) => (
          <span
            key={i}
            style={{ display: 'block', color: i >= p.highlightFrom ? p.highlightColor : p.terminalColor }}
          >
            {line}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function ProjectCard({ project: p }) {
  const isTerm = p.type === 'terminal'

  return (
    <div className="project-card">
      {/* Preview */}
      <div className="card-preview">
        <div className="card-preview-mock mock-site" style={{ background: p.mockBg }}>
          <MockHeader />
          {isTerm ? <TerminalMock project={p} /> : <FrontendMock project={p} />}
        </div>
        <div className="card-overlay" />
        <span className={`card-tech-badge ${p.badgeClass}`}>{p.badge}</span>
      </div>

      {/* Body */}
      <div className="card-body">
        <div className="card-num">{p.id}</div>
        <h3 className="card-title">{p.title}</h3>
        <p className="card-desc">{p.desc}</p>
        <div className="card-stack">
          {p.stack.map((s) => <span key={s} className="stack-tag">{s}</span>)}
        </div>
        <a href="https://github.com/pierrebm12" className="card-link">Ver proyecto →</a>
      </div>
    </div>
  )
}

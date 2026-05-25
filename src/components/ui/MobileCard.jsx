// ─────────────────────────────────────────────
//  src/components/ui/MobileCard.jsx
//  Card with phone mockup preview
// ─────────────────────────────────────────────

function PhoneContent({ project: p }) {
  if (p.type === 'social') return (
    <>
      <div style={{ height: '50px', background: 'radial-gradient(circle,rgba(123,47,255,0.3),rgba(0,245,255,0.1))', borderRadius: '50%', width: '50px', margin: '0 auto', border: '2px solid rgba(123,47,255,0.4)' }} />
      <div style={{ height: '4px', background: 'rgba(255,255,255,0.15)', borderRadius: '2px', marginTop: '6px' }} />
      <div style={{ height: '4px', background: 'rgba(255,255,255,0.1)',  borderRadius: '2px', width: '70%', marginTop: '3px' }} />
      <div style={{ flex: 1, background: 'rgba(123,47,255,0.08)', border: '1px solid rgba(123,47,255,0.15)', borderRadius: '3px', marginTop: '4px' }} />
    </>
  )

  if (p.type === 'delivery') return (
    <>
      {[0.6, 0.4].map((o, i) => (
        <div key={i} style={{ height: '20px', background: `rgba(0,255,136,${o * 0.25})`, borderRadius: '3px', display: 'flex', alignItems: 'center', padding: '0 4px', gap: '3px', marginBottom: '3px' }}>
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: `rgba(0,255,136,${o})` }} />
          <div style={{ height: '3px', background: 'rgba(255,255,255,0.2)', flex: 1, borderRadius: '1px' }} />
        </div>
      ))}
      <div style={{ flex: 1, background: 'rgba(0,255,136,0.05)', border: '1px solid rgba(0,255,136,0.1)', borderRadius: '3px' }} />
    </>
  )

  if (p.type === 'fintech') return (
    <>
      <div style={{ height: '28px', background: 'linear-gradient(90deg,rgba(255,107,43,0.2),rgba(255,200,0,0.1))', borderRadius: '3px' }} />
      <div style={{ height: '8px', background: 'rgba(255,107,43,0.15)', borderRadius: '4px', marginTop: '4px' }} />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3px', flex: 1, marginTop: '4px' }}>
        <div style={{ background: 'rgba(255,107,43,0.1)', borderRadius: '3px' }} />
        <div style={{ background: 'rgba(255,107,43,0.07)', borderRadius: '3px' }} />
      </div>
    </>
  )

  // Default: enterprise blocks grid
  const blocks = p.phoneBlocks || []
  const gridBlocks = blocks.filter((b) => !b.full)
  const topBlock   = blocks.find((b) => b.full)
  return (
    <>
      {topBlock && (
        <div style={{ height: topBlock.height, background: `rgba(0,245,255,0.12)`, border: `1px solid ${topBlock.border}`, borderRadius: '4px' }} />
      )}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3px', flex: 1, marginTop: '4px' }}>
        {gridBlocks.map((b, i) => (
          <div key={i} style={{ background: b.bg, border: `1px solid ${b.border}`, borderRadius: '3px' }} />
        ))}
      </div>
    </>
  )
}

export default function MobileCard({ project: p }) {
  return (
    <div className="project-card">
      {/* Phone mockup preview */}
      <div className="card-preview" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg,#060c1e,#0d1530)' }}>
        <div style={{
          width: '90px', height: '155px',
          border: `2px solid ${p.phoneBorder}`,
          borderRadius: '16px', overflow: 'hidden',
          boxShadow: `0 0 25px ${p.phoneShadow}`,
          background: p.phoneBg,
          display: 'flex', flexDirection: 'column',
        }}>
          {/* Phone top bar */}
          <div style={{ height: '20px', background: p.phoneHeaderBg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <div style={{ width: '20px', height: '3px', background: 'rgba(255,255,255,0.3)', borderRadius: '2px' }} />
          </div>
          {/* Phone screen */}
          <div style={{ flex: 1, padding: '6px', display: 'flex', flexDirection: 'column', gap: '4px', minHeight: 0 }}>
            <PhoneContent project={p} />
          </div>
        </div>
        <div className="card-overlay" />
        <span className={`card-tech-badge ${p.badgeClass}`}>{p.badge}</span>
      </div>

      {/* Card body */}
      <div className="card-body">
        <div className="card-num">{p.id}</div>
        <h3 className="card-title">{p.title}</h3>
        <p className="card-desc">{p.desc}</p>
        <div className="card-stack">
          {p.stack.map((s) => <span key={s} className="stack-tag">{s}</span>)}
        </div>
        <a href="#" className="card-link">Ver proyecto →</a>
      </div>
    </div>
  )
}

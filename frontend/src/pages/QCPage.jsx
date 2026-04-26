import { useState } from 'react'
import { flushSync } from 'react-dom'
import { useNavigate, useLocation, Link } from 'react-router-dom'

// ── Overlay ────────────────────────────────────────────────────────────────────

function PlanGeneratingOverlay({ stage, progress }) {
  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 9999,
      background: 'rgba(242,237,227,0.94)',
      backdropFilter: 'blur(6px)',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      gap: 28, fontFamily: 'Inter, sans-serif',
    }}>
      <div style={{
        width: 36, height: 36, borderRadius: '50%',
        border: '2px solid rgba(0,0,0,0.08)',
        borderTopColor: '#111110',
        animation: 'spin 0.75s linear infinite',
      }} />

      <div style={{ textAlign: 'center', maxWidth: 340 }}>
        <h2 style={{ fontSize: 17, fontWeight: 600, color: '#111110', marginBottom: 5 }}>
          Generating Experiment Plan
        </h2>
        <p style={{ fontSize: 13, color: '#9A9A94', minHeight: 20, transition: 'all 0.3s' }}>
          {stage || 'Initialising…'}
        </p>
      </div>

      <div style={{ width: 260 }}>
        <div style={{ height: 2, background: 'rgba(0,0,0,0.08)', borderRadius: 99, overflow: 'hidden' }}>
          <div style={{
            height: '100%', width: `${progress}%`,
            background: '#111110', borderRadius: 99,
            transition: 'width 0.45s ease',
          }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 5 }}>
          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, color: '#9A9A94' }}>Typically 30–60 s</span>
          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: '#9A9A94' }}>{Math.round(progress)}%</span>
        </div>
      </div>
    </div>
  )
}

// ── Novelty config ─────────────────────────────────────────────────────────────

const NOVELTY_CONFIG = {
  'not found': {
    label: 'Novel — No Prior Protocol Found',
    color: '#2D7A3A',
    bg: '#dcf0dc',
    border: 'rgba(45,122,58,0.2)',
    dot: '#2D7A3A',
    description: 'No existing protocols match this hypothesis in the searched repositories. This appears to be unexplored territory — proceed with confidence.',
  },
  'similar work exists': {
    label: 'Similar Work Exists',
    color: '#7a5200',
    bg: '#fff3d6',
    border: 'rgba(122,82,0,0.2)',
    dot: '#7a5200',
    description: 'Related or adjacent protocols have been published. Review the references below to understand existing approaches before generating your plan.',
  },
  'exact match found': {
    label: 'Exact Match Found',
    color: '#C0392B',
    bg: '#fde8e5',
    border: 'rgba(192,57,43,0.2)',
    dot: '#C0392B',
    description: 'An existing protocol closely matches this hypothesis. Consider refining your research question to establish greater novelty.',
  },
}

// ── Activity item (mimics Cursor tool call row) ────────────────────────────────

function ActivityItem({ label, done, children }) {
  const [open, setOpen] = useState(false)

  return (
    <div style={{ paddingBottom: 2 }}>
      <button
        onClick={() => children && setOpen(o => !o)}
        style={{
          display: 'flex', alignItems: 'center', gap: 9,
          width: '100%', padding: '5px 0',
          background: 'transparent', border: 'none',
          cursor: children ? 'pointer' : 'default',
          fontFamily: 'Inter, sans-serif', fontSize: 13, color: '#4A4A44',
          textAlign: 'left',
        }}
      >
        <span style={{
          fontFamily: 'JetBrains Mono, monospace', fontSize: 10,
          color: done ? '#2D7A3A' : '#9A9A94', flexShrink: 0, width: 12,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          {done
            ? <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            : <span style={{ width: 6, height: 6, borderRadius: '50%', border: '1.5px solid #9A9A94', display: 'inline-block' }} />
          }
        </span>
        <span style={{ flex: 1 }}>{label}</span>
        {children && (
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
            style={{ color: '#9A9A94', transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.15s', flexShrink: 0 }}>
            <polyline points="6 9 12 15 18 9" />
          </svg>
        )}
      </button>
      {open && children && (
        <div style={{ paddingLeft: 21, paddingBottom: 6 }}>{children}</div>
      )}
    </div>
  )
}

// ── Main ───────────────────────────────────────────────────────────────────────

export default function QCPage() {
  const navigate  = useNavigate()
  const location  = useLocation()
  const { qcResult, question } = location.state || {}

  const [loading, setLoading]   = useState(false)
  const [error, setError]       = useState('')
  const [stage, setStage]       = useState('')
  const [progress, setProgress] = useState(0)

  if (!qcResult || !question) {
    return (
      <div style={{ minHeight: '100vh', background: '#F2EDE3', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Inter, sans-serif' }}>
        <div style={{ background: '#FAFAF8', border: '1px solid rgba(0,0,0,0.08)', borderRadius: 8, padding: 32, textAlign: 'center', maxWidth: 320 }}>
          <p style={{ fontSize: 13, color: '#9A9A94', marginBottom: 16 }}>No QC data found.</p>
          <Link to="/" style={{ display: 'inline-block', background: '#000', color: '#fff', padding: '7px 16px', borderRadius: 5, fontSize: 13, textDecoration: 'none', fontWeight: 500 }}>
            ← Start over
          </Link>
        </div>
      </div>
    )
  }

  const cfg = NOVELTY_CONFIG[qcResult.novelty_signal] || NOVELTY_CONFIG['similar work exists']

  const handleProceed = async () => {
    setLoading(true)
    setError('')
    setStage('')
    setProgress(0)
    try {
      const res = await fetch('http://localhost:8000/generate-plan/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question,
          literature_context: qcResult.context_summary || '',
          references: qcResult.references || [],
        }),
      })
      if (!res.ok) throw new Error(`Server error ${res.status}`)

      const reader  = res.body.getReader()
      const decoder = new TextDecoder()
      let buffer    = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        buffer += decoder.decode(value, { stream: true })
        const lines = buffer.split('\n')
        buffer = lines.pop()
        for (const line of lines) {
          if (!line.startsWith('data: ')) continue
          const data = JSON.parse(line.slice(6))
          if (data.stage === 'error') throw new Error(data.message)
          if (data.stage === 'done') {
            navigate('/plan', { state: { plan: data.plan, question } })
            return
          }
          flushSync(() => {
            setStage(data.stage)
            setProgress(data.pct)
          })
        }
      }
    } catch (err) {
      setError(err.message || 'Failed to generate plan.')
      setLoading(false)
    }
  }

  const refCount = qcResult.references?.length ?? 0

  return (
    <div style={{ minHeight: '100vh', background: '#F2EDE3', display: 'flex', flexDirection: 'column', fontFamily: 'Inter, sans-serif' }}>
      {loading && <PlanGeneratingOverlay stage={stage} progress={progress} />}

      {/* Top bar */}
      <header style={{
        display: 'flex', alignItems: 'center', gap: 8,
        padding: '11px 20px',
        borderBottom: '1px solid rgba(0,0,0,0.08)',
        background: '#FAFAF8',
      }}>
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 5 }}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#9A9A94' }}>
            <polyline points="15 18 9 12 15 6" />
          </svg>
          <span style={{ fontSize: 12, color: '#9A9A94' }}>The AI Scientist</span>
        </Link>
        <span style={{ color: 'rgba(0,0,0,0.2)', fontSize: 12 }}>/</span>
        <span style={{ fontSize: 12, color: '#4A4A44', fontWeight: 500 }}>Literature QC</span>
      </header>

      {/* Scrollable content */}
      <main style={{ flex: 1, display: 'flex', justifyContent: 'center', padding: '28px 20px 100px' }}>
        <div style={{ width: '100%', maxWidth: 620, display: 'flex', flexDirection: 'column', gap: 20 }}>

          {/* Hypothesis block — like a user prompt bubble */}
          <div style={{
            background: '#FAFAF8',
            border: '1px solid rgba(0,0,0,0.08)',
            borderRadius: 8, padding: '13px 18px',
          }}>
            <p style={{ fontSize: 10, fontWeight: 500, letterSpacing: '0.07em', color: '#9A9A94', textTransform: 'uppercase', marginBottom: 6 }}>
              Hypothesis
            </p>
            <p style={{ fontSize: 14, color: '#111110', lineHeight: 1.65 }}>"{question}"</p>
          </div>

          {/* Activity feed — Cursor-style tool calls */}
          <div style={{ paddingLeft: 2 }}>
            <ActivityItem label="Fetched literature database" done />
            <ActivityItem label={`Analysed ${refCount} reference${refCount !== 1 ? 's' : ''}`} done />
            {refCount > 0 && (
              <ActivityItem label={`Read ${refCount} paper${refCount !== 1 ? 's' : ''}`} done>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 5, paddingTop: 2 }}>
                  {qcResult.references.map((url, i) => (
                    <a key={i} href={url} target="_blank" rel="noopener noreferrer"
                      style={{ display: 'flex', alignItems: 'baseline', gap: 7, textDecoration: 'none', wordBreak: 'break-all' }}>
                      <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: '#9A9A94', flexShrink: 0 }}>[{i + 1}]</span>
                      <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: '#4A4A44', lineHeight: 1.5, borderBottom: '1px solid rgba(0,0,0,0.12)' }}>{url}</span>
                    </a>
                  ))}
                </div>
              </ActivityItem>
            )}
          </div>

          {/* Novelty signal result */}
          <div style={{
            background: cfg.bg,
            border: `1px solid ${cfg.border}`,
            borderRadius: 8, padding: '13px 18px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 7 }}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: cfg.dot, flexShrink: 0, display: 'inline-block' }} />
              <span style={{ fontSize: 13, fontWeight: 600, color: cfg.color }}>{cfg.label}</span>
            </div>
            <p style={{ fontSize: 13, color: '#4A4A44', lineHeight: 1.65 }}>{cfg.description}</p>
          </div>

          {/* Context summary */}
          {qcResult.context_summary && (
            <div>
              <p style={{ fontSize: 10, fontWeight: 500, letterSpacing: '0.07em', color: '#9A9A94', textTransform: 'uppercase', marginBottom: 8 }}>
                Literature Snapshot
              </p>
              <div style={{
                fontSize: 13, color: '#4A4A44', lineHeight: 1.7,
                whiteSpace: 'pre-wrap', maxHeight: 160, overflowY: 'auto',
                padding: '12px 16px',
                background: '#FAFAF8',
                border: '1px solid rgba(0,0,0,0.07)',
                borderRadius: 6,
              }}>
                {qcResult.context_summary}
              </div>
            </div>
          )}

          {error && (
            <p style={{ fontSize: 13, padding: '9px 13px', borderRadius: 5, color: '#C0392B', background: '#fde8e5', border: '1px solid rgba(192,57,43,0.2)' }}>
              {error}
            </p>
          )}
        </div>
      </main>

      {/* Fixed bottom CTA — like Cursor's composer bar */}
      <div style={{
        position: 'fixed', bottom: 0, left: 0, right: 0,
        padding: '14px 20px',
        background: 'rgba(242,237,227,0.96)',
        borderTop: '1px solid rgba(0,0,0,0.08)',
        backdropFilter: 'blur(4px)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
      }}>
        <button
          onClick={handleProceed}
          disabled={loading}
          style={{
            background: '#000', color: '#fff', border: 'none', borderRadius: 6,
            padding: '10px 28px',
            fontFamily: 'Inter, sans-serif', fontSize: 14, fontWeight: 500,
            cursor: loading ? 'not-allowed' : 'pointer',
            opacity: loading ? 0.45 : 1,
            display: 'flex', alignItems: 'center', gap: 8,
            transition: 'opacity 0.15s',
          }}
        >
          Proceed to Plan Generation
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="5" y1="12" x2="19" y2="12"/>
            <polyline points="12 5 19 12 12 19"/>
          </svg>
        </button>
        <p style={{ fontSize: 11, color: '#9A9A94' }}>
          Plan generation uses structured output — typically 30–60 s
        </p>
      </div>
    </div>
  )
}

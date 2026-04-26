import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const EXAMPLES = [
  'Does CRISPR-Cas9 efficiently edit plant cell genomes via Agrobacterium-mediated transformation?',
  'Can graphene oxide membranes selectively filter microplastics from freshwater samples?',
  "Do gut microbiome changes modulate Alzheimer's disease progression in murine models?",
]

const S = {
  page: {
    minHeight: '100vh',
    background: '#F2EDE3',
    display: 'flex',
    flexDirection: 'column',
    fontFamily: 'Inter, system-ui, sans-serif',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '11px 20px',
    borderBottom: '1px solid rgba(0,0,0,0.08)',
    background: '#FAFAF8',
  },
  logoRow: { display: 'flex', alignItems: 'center', gap: 8 },
  logoText: { fontSize: 13, fontWeight: 500, color: '#111110' },
  versionBadge: {
    fontFamily: 'JetBrains Mono, monospace',
    fontSize: 11,
    color: '#9A9A94',
    background: 'rgba(0,0,0,0.05)',
    padding: '2px 8px',
    borderRadius: 4,
    border: '1px solid rgba(0,0,0,0.08)',
  },
  main: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '48px 20px',
  },
  inner: {
    width: '100%',
    maxWidth: 620,
    display: 'flex',
    flexDirection: 'column',
    gap: 28,
  },
  heading: {
    textAlign: 'center',
  },
  h1: {
    fontSize: 30,
    fontWeight: 600,
    color: '#111110',
    letterSpacing: '-0.02em',
    lineHeight: 1.25,
    marginBottom: 8,
  },
  subtitle: { fontSize: 13, color: '#9A9A94', lineHeight: 1.6 },
  composerCard: {
    background: '#FAFAF8',
    border: '1px solid rgba(0,0,0,0.10)',
    borderRadius: 8,
    overflow: 'hidden',
    boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
  },
  textarea: {
    display: 'block',
    width: '100%',
    padding: '16px 20px',
    fontFamily: 'Inter, sans-serif',
    fontSize: 14,
    color: '#111110',
    background: 'transparent',
    border: 'none',
    outline: 'none',
    resize: 'none',
    minHeight: 120,
    lineHeight: 1.7,
  },
  toolbar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '9px 14px',
    borderTop: '1px solid rgba(0,0,0,0.06)',
    background: 'rgba(0,0,0,0.015)',
  },
  toolbarLeft: { display: 'flex', alignItems: 'center', gap: 10 },
  wordCount: { fontSize: 12, color: '#9A9A94' },
  shortcut: {
    fontFamily: 'JetBrains Mono, monospace',
    fontSize: 10,
    color: '#9A9A94',
    opacity: 0.65,
  },
  submitBtn: {
    background: '#000000',
    color: '#ffffff',
    border: 'none',
    borderRadius: 5,
    padding: '6px 14px',
    fontSize: 13,
    fontFamily: 'Inter, sans-serif',
    fontWeight: 500,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    transition: 'opacity 0.15s, background 0.12s',
  },
  errorBox: {
    marginTop: 8,
    fontSize: 13,
    padding: '9px 13px',
    borderRadius: 5,
    color: '#C0392B',
    background: '#fde8e5',
    border: '1px solid rgba(192,57,43,0.2)',
  },
  examplesLabel: {
    fontSize: 11,
    fontWeight: 500,
    letterSpacing: '0.08em',
    color: '#9A9A94',
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  exampleBtn: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: 10,
    padding: '10px 14px',
    borderRadius: 6,
    border: '1px solid rgba(0,0,0,0.08)',
    background: 'rgba(250,250,248,0.9)',
    cursor: 'pointer',
    fontFamily: 'Inter, sans-serif',
    fontSize: 13,
    color: '#4A4A44',
    textAlign: 'left',
    lineHeight: 1.55,
    width: '100%',
    transition: 'background 0.12s, border-color 0.12s',
  },
  arrowGlyph: {
    fontFamily: 'JetBrains Mono, monospace',
    fontSize: 10,
    color: '#9A9A94',
    flexShrink: 0,
    marginTop: 2,
  },
  footer: {
    padding: '11px 20px',
    borderTop: '1px solid rgba(0,0,0,0.06)',
    textAlign: 'center',
    fontSize: 11,
    color: '#9A9A94',
  },
}

function ArrowIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12"/>
      <polyline points="12 5 19 12 12 19"/>
    </svg>
  )
}

export default function InputPage() {
  const [question, setQuestion] = useState('')
  const [loading, setLoading]   = useState(false)
  const [error, setError]       = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!question.trim()) return
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/literature-qc', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: question.trim() }),
      })
      if (!res.ok) throw new Error(`Server error ${res.status}`)
      const data = await res.json()
      navigate('/qc', { state: { qcResult: data, question: question.trim() } })
    } catch (err) {
      setError(err.message || 'Failed to reach server. Is the backend running?')
      setLoading(false)
    }
  }

  const wordCount = question.trim() ? question.trim().split(/\s+/).length : 0

  return (
    <div style={S.page}>
      {loading && <div className="load-bar" />}

      <header style={S.header}>
        <div style={S.logoRow}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#4A4A44' }}>
            <path d="M12 2a10 10 0 1 0 10 10"/>
            <path d="M12 6v6l4 2"/>
            <circle cx="18" cy="6" r="3" fill="currentColor" stroke="none" style={{ color: '#111110' }}/>
          </svg>
          <span style={S.logoText}>The AI Scientist</span>
        </div>
        <span style={S.versionBadge}>v1.0.0</span>
      </header>

      <main style={S.main}>
        <div style={S.inner}>

          <div style={S.heading}>
            <h1 style={S.h1}>
              From hypothesis to<br />runnable experiment
            </h1>
            <p style={S.subtitle}>
              Enter your scientific question. We check prior literature,<br />
              then generate a complete, operationally grounded lab protocol.
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div style={S.composerCard}>
              <textarea
                value={question}
                onChange={(e) => {
                  setQuestion(e.target.value)
                  e.target.style.height = 'auto'
                  e.target.style.height = Math.max(120, e.target.scrollHeight) + 'px'
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) handleSubmit(e)
                }}
                placeholder={"Describe your scientific hypothesis in detail…\n\ne.g. Replacing sucrose with trehalose as a cryoprotectant will increase post-thaw viability of HeLa cells by ≥15 percentage points vs the standard DMSO protocol."}
                disabled={loading}
                autoFocus
                style={S.textarea}
              />
              <div style={S.toolbar}>
                <div style={S.toolbarLeft}>
                  <span style={S.wordCount}>
                    {wordCount > 0 ? `${wordCount} words` : 'Be specific — name the intervention, outcome, and threshold'}
                  </span>
                  <span style={S.shortcut}>⌘↵</span>
                </div>
                <button
                  type="submit"
                  disabled={loading || !question.trim()}
                  style={{ ...S.submitBtn, opacity: loading || !question.trim() ? 0.35 : 1, cursor: loading || !question.trim() ? 'not-allowed' : 'pointer' }}
                >
                  {loading ? 'Searching…' : <><span>Analyse</span><ArrowIcon /></>}
                </button>
              </div>
            </div>

            {error && <p style={S.errorBox}>{error}</p>}
          </form>

          <div>
            <p style={S.examplesLabel}>Example hypotheses</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {EXAMPLES.map((ex) => (
                <button
                  key={ex}
                  type="button"
                  onClick={() => setQuestion(ex)}
                  disabled={loading}
                  style={{ ...S.exampleBtn, opacity: loading ? 0.5 : 1 }}
                  onMouseEnter={e => { e.currentTarget.style.background = '#E8E3D8'; e.currentTarget.style.borderColor = 'rgba(0,0,0,0.13)' }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(250,250,248,0.9)'; e.currentTarget.style.borderColor = 'rgba(0,0,0,0.08)' }}
                >
                  <span style={S.arrowGlyph}>›</span>
                  {ex}
                </button>
              ))}
            </div>
          </div>
        </div>
      </main>

      <footer style={S.footer}>
        Hack-Nation × World Bank Youth Summit · Global AI Hackathon 2026
      </footer>
    </div>
  )
}

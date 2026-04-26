import { useState } from 'react'
import { Link, useLocation, Navigate } from 'react-router-dom'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'
import InlineEdit from '../components/InlineEdit'
import Toast from '../components/Toast'

// Neutral monochrome palette for charts — matches the warm-grey Cursor aesthetic
const CHART_COLORS = ['#111110', '#3D3D3A', '#5E5E5A', '#7A7A76', '#96968E', '#B2B2A8', '#C8C8C0']

// ── Top Bar ─────────────────────────────────────────────────────────────────────

function TopBar({ plan, question, correctionCount }) {
  return (
    <header style={{ borderBottom: '1px solid rgba(0,0,0,0.08)', background: '#FAFAF8', fontFamily: 'Inter, sans-serif', flexShrink: 0 }}>
      {/* Breadcrumb row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '9px 16px', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 5 }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#9A9A94' }}>
            <polyline points="15 18 9 12 15 6" />
          </svg>
          <span style={{ fontSize: 12, color: '#9A9A94' }}>The AI Scientist</span>
        </Link>
        <span style={{ color: 'rgba(0,0,0,0.18)', fontSize: 12 }}>/</span>
        <Link to="/qc" style={{ textDecoration: 'none' }}>
          <span style={{ fontSize: 12, color: '#9A9A94' }}>Literature QC</span>
        </Link>
        <span style={{ color: 'rgba(0,0,0,0.18)', fontSize: 12 }}>/</span>
        <span style={{ fontSize: 12, color: '#111110', fontWeight: 500 }}>Experiment Plan</span>

        {correctionCount > 0 && (
          <span style={{
            marginLeft: 'auto',
            fontFamily: 'JetBrains Mono, monospace', fontSize: 11,
            color: '#2D7A3A', background: '#dcf0dc',
            padding: '2px 8px', borderRadius: 4,
            border: '1px solid rgba(45,122,58,0.2)',
          }}>
            +{correctionCount} correction{correctionCount !== 1 ? 's' : ''}
          </span>
        )}
      </div>

      {/* Hypothesis + stat chips */}
      <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 14, padding: '8px 16px' }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <span style={{ fontSize: 10, fontWeight: 500, letterSpacing: '0.07em', color: '#9A9A94', textTransform: 'uppercase' }}>Hypothesis · </span>
          <span style={{ fontSize: 12, color: '#4A4A44' }}>"{question}"</span>
        </div>
        <div style={{ display: 'flex', gap: 16, flexShrink: 0 }}>
          {[
            { label: 'Budget', val: `$${Number(plan.total_budget).toLocaleString('en-US', { minimumFractionDigits: 0 })}` },
            { label: 'Steps',  val: plan.protocol?.length ?? 0 },
            { label: 'Matls',  val: plan.materials?.length ?? 0 },
            { label: 'Phases', val: plan.timeline?.length ?? 0 },
          ].map(({ label, val }) => (
            <div key={label} style={{ textAlign: 'right' }}>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 13, fontWeight: 500, color: '#111110', lineHeight: 1.2 }}>{val}</div>
              <div style={{ fontSize: 10, color: '#9A9A94', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</div>
            </div>
          ))}
        </div>
      </div>
    </header>
  )
}

// ── Left panel: Protocol list ───────────────────────────────────────────────────

function ProtocolPanel({ steps, activeStep, onStepChange }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ padding: '10px 14px', borderBottom: '1px solid rgba(0,0,0,0.06)', flexShrink: 0 }}>
        <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 10, fontWeight: 500, letterSpacing: '0.08em', color: '#9A9A94', textTransform: 'uppercase' }}>
          Protocol · {steps.length} step{steps.length !== 1 ? 's' : ''}
        </p>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '4px 0' }}>
        {steps.map((item, i) => {
          const stepText = typeof item === 'string' ? item : item.step
          const citations = typeof item === 'string' ? [] : (item.citations || [])
          const isActive  = activeStep === i
          const isDone    = i < activeStep

          return (
            <button
              key={i}
              onClick={() => onStepChange(isActive ? -1 : i)}
              className="step-item"
              style={{
                animationDelay: `${i * 0.025}s`,
                display: 'flex', alignItems: 'flex-start', gap: 9,
                width: '100%', padding: '7px 14px',
                background: isActive ? '#E8E3D8' : 'transparent',
                border: 'none',
                borderLeft: isActive ? '2px solid #111110' : '2px solid transparent',
                cursor: 'pointer', textAlign: 'left',
                transition: 'background 0.1s',
              }}
              onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = 'rgba(0,0,0,0.03)' }}
              onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = 'transparent' }}
            >
              <span style={{
                fontFamily: 'JetBrains Mono, monospace', fontSize: 10,
                color: isDone ? '#2D7A3A' : isActive ? '#111110' : '#9A9A94',
                flexShrink: 0, marginTop: 1,
                display: 'flex', alignItems: 'center', width: 16, justifyContent: 'center',
              }}>
                {isDone
                  ? <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                  : String(i + 1).padStart(2, '0')
                }
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{
                  fontFamily: 'Inter, sans-serif', fontSize: 12, lineHeight: 1.45,
                  color: isActive ? '#111110' : isDone ? '#9A9A94' : '#4A4A44',
                  fontWeight: isActive ? 500 : 400,
                  overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                }}>
                  {stepText}
                </p>
                {citations.length > 0 && (
                  <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9, color: '#9A9A94' }}>
                    [{citations.length} ref{citations.length !== 1 ? 's' : ''}]
                  </span>
                )}
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}

// ── Step detail card (shown in middle panel) ───────────────────────────────────

function StepDetail({ step, stepIndex, totalSteps, question, onCorrection, onStepChange, localSteps, setLocalSteps }) {
  const stepText  = typeof step === 'string' ? step : step.step
  const citations = typeof step === 'string' ? [] : (step.citations || [])

  return (
    <div style={{
      background: '#FAFAF8', border: '1px solid rgba(0,0,0,0.08)', borderRadius: 7,
      padding: '15px 18px', display: 'flex', flexDirection: 'column', gap: 12,
      fontFamily: 'Inter, sans-serif',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: '#9A9A94' }}>
          Step {String(stepIndex + 1).padStart(2, '0')} / {String(totalSteps).padStart(2, '0')}
        </span>
        <button onClick={() => onStepChange(-1)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#9A9A94', fontSize: 18, lineHeight: 1, padding: '0 2px' }}>×</button>
      </div>

      <InlineEdit
        originalText={stepText}
        question={question}
        category="protocol"
        itemLabel={`Step ${stepIndex + 1}`}
        onSaved={(corrected) => {
          const updated = [...localSteps]
          updated[stepIndex] = typeof step === 'string' ? corrected : { ...step, step: corrected }
          setLocalSteps(updated)
          onCorrection()
        }}
      >
        <p style={{ fontSize: 13, color: '#111110', lineHeight: 1.7 }}>{stepText}</p>
      </InlineEdit>

      {citations.length > 0 && (
        <div style={{ borderTop: '1px solid rgba(0,0,0,0.06)', paddingTop: 10 }}>
          <p style={{ fontSize: 10, fontWeight: 500, letterSpacing: '0.07em', color: '#9A9A94', textTransform: 'uppercase', marginBottom: 6 }}>References</p>
          {citations.map((url, ci) => (
            <a key={ci} href={url} target="_blank" rel="noopener noreferrer"
              style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 4, textDecoration: 'none', wordBreak: 'break-all' }}>
              <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9, color: '#9A9A94', flexShrink: 0 }}>[{ci + 1}]</span>
              <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: '#4A4A44', lineHeight: 1.4, borderBottom: '1px solid rgba(0,0,0,0.12)' }}>{url}</span>
            </a>
          ))}
        </div>
      )}

      <div style={{ display: 'flex', gap: 7 }}>
        {stepIndex > 0 && (
          <button onClick={() => onStepChange(stepIndex - 1)} className="btn-ghost" style={{ padding: '4px 11px', fontSize: 12 }}>← Prev</button>
        )}
        {stepIndex < totalSteps - 1 && (
          <button onClick={() => onStepChange(stepIndex + 1)} className="btn-primary" style={{ padding: '4px 11px', fontSize: 12 }}>Next →</button>
        )}
        {stepIndex === totalSteps - 1 && (
          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, padding: '4px 11px', borderRadius: 5, background: '#dcf0dc', color: '#2D7A3A', border: '1px solid rgba(45,122,58,0.2)' }}>
            ✓ Protocol complete
          </span>
        )}
      </div>
    </div>
  )
}

// ── Budget tab ─────────────────────────────────────────────────────────────────

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  const d = payload[0]
  const pct = ((d.value / d.payload.total) * 100).toFixed(1)
  return (
    <div style={{ background: '#FAFAF8', border: '1px solid rgba(0,0,0,0.10)', borderRadius: 6, padding: '8px 12px', boxShadow: '0 4px 12px rgba(0,0,0,0.07)', fontFamily: 'Inter, sans-serif' }}>
      <p style={{ fontSize: 11, color: '#9A9A94', marginBottom: 2 }}>{d.payload.item}</p>
      <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 14, fontWeight: 600, color: '#111110' }}>${Number(d.value).toFixed(2)}</p>
      <p style={{ fontSize: 11, color: '#9A9A94', marginTop: 1 }}>{pct}% of total</p>
    </div>
  )
}

function BudgetTab({ budget, totalBudget, question, onCorrection }) {
  const [local, setLocal]         = useState(budget)
  const [highlighted, setHighlighted] = useState(null)
  const chartData = local.map(r => ({ ...r, total: totalBudget }))
  const largest   = [...local].sort((a, b) => b.cost - a.cost)[0]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, fontFamily: 'Inter, sans-serif' }}>
      {/* Summary chips */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
        {[
          { label: 'Total Budget', val: `$${Number(totalBudget).toLocaleString('en-US', { minimumFractionDigits: 2 })}` },
          { label: 'Line Items',   val: local.length },
          { label: 'Largest Item', val: largest ? `$${Number(largest.cost).toFixed(2)}` : '—', sub: largest?.item },
        ].map(({ label, val, sub }) => (
          <div key={label} style={{ background: '#FAFAF8', border: '1px solid rgba(0,0,0,0.08)', borderRadius: 6, padding: '11px 13px' }}>
            <p style={{ fontSize: 10, fontWeight: 500, letterSpacing: '0.06em', color: '#9A9A94', textTransform: 'uppercase', marginBottom: 4 }}>{label}</p>
            <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 15, fontWeight: 600, color: '#111110' }}>{val}</p>
            {sub && <p style={{ fontSize: 11, color: '#9A9A94', marginTop: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{sub}</p>}
          </div>
        ))}
      </div>

      {/* Donut chart + legend */}
      <div style={{ background: '#FAFAF8', border: '1px solid rgba(0,0,0,0.08)', borderRadius: 6, padding: 16, display: 'flex', gap: 18, alignItems: 'center' }}>
        <div style={{ width: 150, height: 150, flexShrink: 0 }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={chartData} cx="50%" cy="50%" innerRadius={40} outerRadius={68} paddingAngle={2} dataKey="cost"
                onMouseEnter={(_, i) => setHighlighted(i)} onMouseLeave={() => setHighlighted(null)}>
                {chartData.map((_, i) => (
                  <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} stroke="transparent"
                    opacity={highlighted === null || highlighted === i ? 1 : 0.25}
                    style={{ cursor: 'pointer', transition: 'opacity 0.15s' }} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 5 }}>
          {local.map((row, i) => {
            const pct = ((row.cost / totalBudget) * 100).toFixed(1)
            return (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 7, opacity: highlighted === null || highlighted === i ? 1 : 0.3, transition: 'opacity 0.15s' }}
                onMouseEnter={() => setHighlighted(i)} onMouseLeave={() => setHighlighted(null)}>
                <span style={{ width: 8, height: 8, borderRadius: 2, background: CHART_COLORS[i % CHART_COLORS.length], flexShrink: 0 }} />
                <span style={{ fontSize: 12, color: '#4A4A44', flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{row.item}</span>
                <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: '#9A9A94', flexShrink: 0 }}>{pct}%</span>
              </div>
            )
          })}
        </div>
      </div>

      {/* Line items */}
      <div style={{ background: '#FAFAF8', border: '1px solid rgba(0,0,0,0.08)', borderRadius: 6, overflow: 'hidden' }}>
        <div style={{ padding: '9px 14px', borderBottom: '1px solid rgba(0,0,0,0.06)', display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ fontSize: 10, fontWeight: 500, letterSpacing: '0.06em', color: '#9A9A94', textTransform: 'uppercase' }}>Line Items</span>
          <span style={{ fontSize: 11, color: '#9A9A94' }}>Hover to correct</span>
        </div>
        {local.map((row, i) => {
          const pct = (row.cost / totalBudget) * 100
          return (
            <InlineEdit key={i} originalText={`${row.item} — $${Number(row.cost).toFixed(2)}`} question={question} category="budget" itemLabel={row.item}
              onSaved={(corrected) => {
                const updated = [...local]
                const parts = corrected.split('—')
                updated[i] = { ...updated[i], item: parts[0]?.trim() || row.item }
                setLocal(updated)
                onCorrection()
              }}>
              <div style={{ padding: '9px 14px', borderBottom: i < local.length - 1 ? '1px solid rgba(0,0,0,0.05)' : 'none' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginBottom: 5 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 7, minWidth: 0 }}>
                    <span style={{ width: 6, height: 6, borderRadius: '50%', background: CHART_COLORS[i % CHART_COLORS.length], flexShrink: 0 }} />
                    <span style={{ fontSize: 13, color: '#111110', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{row.item}</span>
                  </div>
                  <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12, fontWeight: 500, color: '#111110', flexShrink: 0 }}>${Number(row.cost).toFixed(2)}</span>
                </div>
                <div style={{ height: 2, background: 'rgba(0,0,0,0.06)', borderRadius: 99, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${pct}%`, background: CHART_COLORS[i % CHART_COLORS.length], borderRadius: 99, transition: 'width 0.4s' }} />
                </div>
              </div>
            </InlineEdit>
          )
        })}
        <div style={{ padding: '9px 14px', borderTop: '1px solid rgba(0,0,0,0.06)', display: 'flex', justifyContent: 'space-between', background: 'rgba(0,0,0,0.02)' }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: '#111110' }}>Total</span>
          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 13, fontWeight: 600, color: '#111110' }}>
            ${Number(totalBudget).toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </span>
        </div>
      </div>
    </div>
  )
}

// ── Materials tab ──────────────────────────────────────────────────────────────

function MaterialsTab({ materials, question, onCorrection }) {
  const [local] = useState(materials)
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 7, fontFamily: 'Inter, sans-serif' }}>
      {local.map((m, i) => (
        <InlineEdit key={i}
          originalText={`${m.name} | SKU: ${m.catalog_number} | Supplier: ${m.supplier} | Price: $${m.unit_price} | Qty: ${m.quantity}`}
          question={question} category="material" itemLabel={m.name} onSaved={() => onCorrection()}>
          <div style={{ background: '#FAFAF8', border: '1px solid rgba(0,0,0,0.08)', borderRadius: 6, padding: '11px 14px', display: 'flex', flexDirection: 'column', gap: 5 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
              <span style={{ fontSize: 13, fontWeight: 500, color: '#111110' }}>{m.name}</span>
              <span style={{ fontSize: 11, color: '#4A4A44', background: 'rgba(0,0,0,0.05)', padding: '2px 7px', borderRadius: 3, flexShrink: 0 }}>{m.supplier}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
              <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: '#9A9A94' }}>
                SKU <span style={{ color: '#4A4A44' }}>{m.catalog_number}</span>
              </span>
              <span style={{ fontSize: 12, color: '#9A9A94' }}>{m.quantity}</span>
              <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12, fontWeight: 500, color: '#111110', marginLeft: 'auto' }}>
                ${Number(m.unit_price).toFixed(2)}
              </span>
            </div>
          </div>
        </InlineEdit>
      ))}
    </div>
  )
}

// ── Timeline tab ───────────────────────────────────────────────────────────────

function TimelineTab({ timeline, question, onCorrection }) {
  const [activePhase, setActivePhase] = useState(0)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14, fontFamily: 'Inter, sans-serif' }}>
      {/* Phase selector row */}
      <div style={{ display: 'flex', borderBottom: '1px solid rgba(0,0,0,0.07)', overflowX: 'auto' }}>
        {timeline.map((phase, i) => (
          <button key={i} onClick={() => setActivePhase(i)}
            style={{
              fontFamily: 'Inter, sans-serif', fontSize: 12, padding: '7px 13px',
              background: 'transparent', border: 'none', cursor: 'pointer',
              color: activePhase === i ? '#111110' : '#9A9A94',
              borderBottom: activePhase === i ? '1.5px solid #111110' : '1.5px solid transparent',
              fontWeight: activePhase === i ? 500 : 400,
              whiteSpace: 'nowrap', flexShrink: 0,
            }}>
            {phase.phase}
          </button>
        ))}
      </div>

      {timeline[activePhase] && (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
          <p style={{ fontSize: 11, color: '#9A9A94' }}>
            {timeline[activePhase].tasks.length} task{timeline[activePhase].tasks.length !== 1 ? 's' : ''} in this phase
          </p>
          {timeline[activePhase].tasks.map((task, j) => (
            <div key={j} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
              <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: '#9A9A94', flexShrink: 0, marginTop: 3 }}>
                {String(j + 1).padStart(2, '0')}
              </span>
              <InlineEdit originalText={task} question={question} category="timeline"
                itemLabel={`${timeline[activePhase].phase} — Task ${j + 1}`} onSaved={onCorrection}>
                <p style={{ fontSize: 13, color: '#4A4A44', lineHeight: 1.65 }}>{task}</p>
              </InlineEdit>
            </div>
          ))}
          <div style={{ display: 'flex', gap: 7, paddingTop: 6 }}>
            {activePhase > 0 && (
              <button onClick={() => setActivePhase(p => p - 1)} className="btn-ghost" style={{ padding: '4px 11px', fontSize: 12 }}>← Previous</button>
            )}
            {activePhase < timeline.length - 1 && (
              <button onClick={() => setActivePhase(p => p + 1)} className="btn-primary" style={{ padding: '4px 11px', fontSize: 12 }}>Next Phase →</button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

// ── Validation tab ─────────────────────────────────────────────────────────────

function ValidationTab({ validation, question, onCorrection }) {
  if (!validation?.length) {
    return <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, color: '#9A9A94' }}>No validation criteria returned.</p>
  }
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontFamily: 'Inter, sans-serif' }}>
      {validation.map((v, i) => (
        <div key={i} style={{ background: '#FAFAF8', border: '1px solid rgba(0,0,0,0.08)', borderRadius: 6, padding: '13px 15px', display: 'flex', flexDirection: 'column', gap: 9 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: '#9A9A94' }}>{String(i + 1).padStart(2, '0')}</span>
            <span style={{ fontSize: 13, fontWeight: 500, color: '#111110' }}>{v.metric}</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 5, paddingLeft: 18 }}>
            <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
              <span style={{ fontSize: 10, color: '#9A9A94', flexShrink: 0, minWidth: 48, paddingTop: 2 }}>Method</span>
              <span style={{ fontSize: 12, color: '#4A4A44', lineHeight: 1.55 }}>{v.method}</span>
            </div>
            <InlineEdit originalText={v.success_threshold} question={question} category="validation"
              itemLabel={`${v.metric} — success threshold`} onSaved={onCorrection}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                <span style={{ fontSize: 10, color: '#2D7A3A', flexShrink: 0, minWidth: 48, paddingTop: 2 }}>Success</span>
                <span style={{ fontSize: 12, color: '#4A4A44', lineHeight: 1.55 }}>{v.success_threshold}</span>
              </div>
            </InlineEdit>
            <InlineEdit originalText={v.failure_indicator} question={question} category="validation"
              itemLabel={`${v.metric} — failure indicator`} onSaved={onCorrection}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                <span style={{ fontSize: 10, color: '#C0392B', flexShrink: 0, minWidth: 48, paddingTop: 2 }}>Failure</span>
                <span style={{ fontSize: 12, color: '#4A4A44', lineHeight: 1.55 }}>{v.failure_indicator}</span>
              </div>
            </InlineEdit>
          </div>
        </div>
      ))}
    </div>
  )
}

// ── Right sidebar: stats overview ──────────────────────────────────────────────

function StatsSidebar({ plan, correctionCount }) {
  const stats = [
    { label: 'Budget',     val: `$${Number(plan.total_budget).toLocaleString('en-US', { minimumFractionDigits: 0 })}` },
    { label: 'Protocol',   val: `${plan.protocol?.length ?? 0} steps` },
    { label: 'Materials',  val: `${plan.materials?.length ?? 0} items` },
    { label: 'Phases',     val: `${plan.timeline?.length ?? 0} phases` },
    { label: 'Validation', val: `${plan.validation?.length ?? 0} checks` },
  ]

  return (
    <div style={{ padding: '14px 14px', display: 'flex', flexDirection: 'column', gap: 14, fontFamily: 'Inter, sans-serif', overflowY: 'auto' }}>
      <p style={{ fontSize: 10, fontWeight: 500, letterSpacing: '0.08em', color: '#9A9A94', textTransform: 'uppercase' }}>Overview</p>
      {stats.map(({ label, val }) => (
        <div key={label} style={{ paddingBottom: 12, borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
          <p style={{ fontSize: 10, color: '#9A9A94', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 2 }}>{label}</p>
          <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 16, fontWeight: 600, color: '#111110', lineHeight: 1.2 }}>{val}</p>
        </div>
      ))}
      {correctionCount > 0 && (
        <div style={{ marginTop: 4 }}>
          <p style={{ fontSize: 10, color: '#9A9A94', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 2 }}>Corrections</p>
          <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 14, fontWeight: 500, color: '#2D7A3A' }}>+{correctionCount}</p>
        </div>
      )}
    </div>
  )
}

// ── Main ───────────────────────────────────────────────────────────────────────

const TABS = ['Budget', 'Materials', 'Timeline', 'Validation']

export default function PlanPage() {
  const location = useLocation()
  const { plan, question } = location.state || {}
  const [activeTab,   setActiveTab]   = useState('Budget')
  const [activeStep,  setActiveStep]  = useState(0)
  const [correctionCount, setCorrectionCount] = useState(0)
  const [toast, setToast]             = useState(null)
  const [localSteps, setLocalSteps]   = useState(plan?.protocol || [])

  if (!plan) return <Navigate to="/" replace />

  const handleCorrection = () => {
    setCorrectionCount(c => c + 1)
    setToast({ message: 'Correction saved — will improve future plans.', type: 'success' })
  }

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', background: '#F2EDE3', overflow: 'hidden', fontFamily: 'Inter, sans-serif' }}>
      <TopBar plan={plan} question={question} correctionCount={correctionCount} />

      {/* Three-panel body */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden', minHeight: 0 }}>

        {/* LEFT: Protocol list ── 260px */}
        <div style={{
          width: 260, flexShrink: 0,
          borderRight: '1px solid rgba(0,0,0,0.08)',
          background: '#FAFAF8',
          display: 'flex', flexDirection: 'column',
          overflow: 'hidden',
        }}>
          <ProtocolPanel
            steps={localSteps}
            activeStep={activeStep}
            onStepChange={setActiveStep}
          />
        </div>

        {/* MIDDLE: Step detail + tabs */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minWidth: 0 }}>
          {/* Step detail (visible when a step is selected) */}
          {activeStep >= 0 && localSteps[activeStep] && (
            <div style={{
              padding: '14px 18px',
              borderBottom: '1px solid rgba(0,0,0,0.07)',
              background: '#F2EDE3',
              overflowY: 'auto',
              maxHeight: '42%',
              flexShrink: 0,
            }}>
              <StepDetail
                step={localSteps[activeStep]}
                stepIndex={activeStep}
                totalSteps={localSteps.length}
                question={question}
                onCorrection={handleCorrection}
                onStepChange={setActiveStep}
                localSteps={localSteps}
                setLocalSteps={setLocalSteps}
              />
            </div>
          )}

          {/* Tab bar */}
          <div style={{
            display: 'flex', gap: 0,
            borderBottom: '1px solid rgba(0,0,0,0.08)',
            background: '#FAFAF8',
            padding: '0 18px',
            flexShrink: 0,
          }}>
            {TABS.map((tab) => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                style={{
                  fontFamily: 'Inter, sans-serif', fontSize: 13,
                  padding: '9px 13px',
                  background: 'transparent', border: 'none', cursor: 'pointer',
                  color: activeTab === tab ? '#111110' : '#9A9A94',
                  borderBottom: activeTab === tab ? '1.5px solid #111110' : '1.5px solid transparent',
                  fontWeight: activeTab === tab ? 500 : 400,
                }}>
                {tab}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '18px' }} className="animate-fade-in" key={activeTab}>
            {activeTab === 'Budget'     && <BudgetTab     budget={plan.budget || []}     totalBudget={plan.total_budget || 0} question={question} onCorrection={handleCorrection} />}
            {activeTab === 'Materials'  && <MaterialsTab  materials={plan.materials || []}               question={question} onCorrection={handleCorrection} />}
            {activeTab === 'Timeline'   && <TimelineTab   timeline={plan.timeline || []}                 question={question} onCorrection={handleCorrection} />}
            {activeTab === 'Validation' && <ValidationTab validation={plan.validation || []}             question={question} onCorrection={handleCorrection} />}
          </div>
        </div>

        {/* RIGHT: Stats sidebar ── 190px */}
        <div style={{
          width: 190, flexShrink: 0,
          borderLeft: '1px solid rgba(0,0,0,0.08)',
          background: '#FAFAF8',
          overflow: 'hidden',
        }}>
          <StatsSidebar plan={plan} correctionCount={correctionCount} />
        </div>
      </div>

      {toast && <Toast message={toast.message} type={toast.type} onDone={() => setToast(null)} />}
    </div>
  )
}

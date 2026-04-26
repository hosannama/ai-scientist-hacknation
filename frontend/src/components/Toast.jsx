import { useEffect, useState } from 'react'

export default function Toast({ message, type = 'success', onDone }) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => {
      setVisible(false)
      setTimeout(onDone, 280)
    }, 3000)
    return () => clearTimeout(t)
  }, [])

  const colors = type === 'success'
    ? { bg: '#dcf0dc', border: 'rgba(45,122,58,0.25)', color: '#2D7A3A' }
    : { bg: '#fde8e5', border: 'rgba(192,57,43,0.25)', color: '#C0392B' }

  return (
    <div style={{
      position: 'fixed', bottom: 22, right: 22, zIndex: 9999,
      background: colors.bg,
      border: `1px solid ${colors.border}`,
      color: colors.color,
      borderRadius: 6, padding: '9px 14px',
      fontFamily: 'Inter, sans-serif', fontSize: 13, fontWeight: 500,
      boxShadow: '0 4px 14px rgba(0,0,0,0.08)',
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateY(0)' : 'translateY(6px)',
      transition: 'opacity 0.28s, transform 0.28s',
      display: 'flex', alignItems: 'center', gap: 8,
      maxWidth: 320,
    }}>
      {type === 'success' ? (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      ) : (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      )}
      {message}
    </div>
  )
}

import { useState, useRef, useEffect } from 'react'

export default function InlineEdit({
  children,
  originalText,
  question,
  category,
  itemLabel = '',
  onSaved,
}) {
  const [hovered, setHovered]   = useState(false)
  const [editing, setEditing]   = useState(false)
  const [draft, setDraft]       = useState(originalText)
  const [comment, setComment]   = useState('')
  const [saving, setSaving]     = useState(false)
  const [saved, setSaved]       = useState(false)
  const textareaRef = useRef(null)

  useEffect(() => {
    if (editing && textareaRef.current) {
      textareaRef.current.focus()
      textareaRef.current.setSelectionRange(draft.length, draft.length)
    }
  }, [editing])

  const handleSave = async () => {
    if (draft.trim() === originalText.trim()) { setEditing(false); return }
    setSaving(true)
    try {
      const res = await fetch('/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          experiment_question: question,
          category,
          item_label: itemLabel,
          original_text: originalText,
          corrected_text: draft.trim(),
          comment: comment.trim(),
        }),
      })
      if (!res.ok) throw new Error('Save failed')
      setSaved(true)
      onSaved?.(draft.trim())
      setTimeout(() => setSaved(false), 2500)
    } catch (err) {
      console.error(err)
    } finally {
      setSaving(false)
      setEditing(false)
      setComment('')
    }
  }

  const handleCancel = () => {
    setEditing(false)
    setDraft(originalText)
    setComment('')
  }

  if (editing) {
    return (
      <div style={{
        display: 'flex', flexDirection: 'column', gap: 7,
        padding: '10px 12px', borderRadius: 6,
        border: '1px solid rgba(0,0,0,0.18)',
        background: '#FAFAF8',
        fontFamily: 'Inter, sans-serif',
      }}>
        <textarea
          ref={textareaRef}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          rows={Math.max(3, Math.ceil(draft.length / 80))}
          style={{
            width: '100%', padding: '8px 10px', resize: 'none',
            fontFamily: 'Inter, sans-serif', fontSize: 13, color: '#111110',
            lineHeight: 1.65, background: '#ffffff',
            border: '1px solid rgba(0,0,0,0.12)', borderRadius: 5, outline: 'none',
          }}
        />
        <input
          type="text"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Why this correction? (optional)"
          style={{
            padding: '6px 10px', fontSize: 12, color: '#4A4A44',
            fontFamily: 'Inter, sans-serif',
            border: '1px solid rgba(0,0,0,0.10)', borderRadius: 5, outline: 'none',
            background: '#ffffff',
          }}
        />
        <div style={{ display: 'flex', gap: 7 }}>
          <button onClick={handleSave} disabled={saving} className="btn-primary" style={{ padding: '5px 12px', fontSize: 12 }}>
            {saving ? 'Saving…' : 'Save Correction'}
          </button>
          <button onClick={handleCancel} className="btn-ghost" style={{ padding: '5px 12px', fontSize: 12 }}>
            Cancel
          </button>
        </div>
      </div>
    )
  }

  return (
    <div
      className="relative group"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        borderRadius: 4,
        background: hovered ? 'rgba(0,0,0,0.03)' : 'transparent',
        outline: hovered ? '1px solid rgba(0,0,0,0.12)' : '1px solid transparent',
        transition: 'background 0.12s, outline 0.12s',
        padding: '2px 4px',
        position: 'relative',
      }}
    >
      {saved && (
        <span style={{
          position: 'absolute', right: 0, top: 0,
          fontFamily: 'Inter, sans-serif', fontSize: 11,
          padding: '2px 8px', borderRadius: 4, zIndex: 10, whiteSpace: 'nowrap',
          background: '#dcf0dc', color: '#2D7A3A', border: '1px solid rgba(45,122,58,0.2)',
        }}>
          ✓ Saved
        </span>
      )}

      {children}

      {hovered && !saved && (
        <button
          onClick={() => setEditing(true)}
          title="Suggest a correction"
          style={{
            position: 'absolute', top: 2, right: 2,
            background: '#FAFAF8', border: '1px solid rgba(0,0,0,0.12)',
            borderRadius: 4, padding: '2px 7px', cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: 4,
            color: '#9A9A94', fontSize: 11,
            fontFamily: 'Inter, sans-serif', fontWeight: 500,
            boxShadow: '0 1px 3px rgba(0,0,0,0.06)', zIndex: 10,
          }}
        >
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
            <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
          </svg>
          Edit
        </button>
      )}
    </div>
  )
}

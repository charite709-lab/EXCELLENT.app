"use client"

import { useState } from 'react'

export function Composer({ disabled, onSubmit }: { disabled?: boolean; onSubmit: (text: string) => Promise<void> }) {
  const [text, setText] = useState('')

  async function handleSubmit(e?: React.FormEvent) {
    e?.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return
    setText('')
    await onSubmit(trimmed)
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 8, alignItems: 'flex-end' }}>
      <button type="button" className="btn" disabled={disabled} title="Simplifier (stub)">
        Simplifier
      </button>
      <button type="button" className="btn" disabled={disabled} title="Approfondir (stub)">
        Approfondir
      </button>
      <textarea
        placeholder="Type your message..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        disabled={disabled}
        aria-label="Message composer"
        data-testid="composer-textarea"
      />
      <button className="btn primary" type="submit" disabled={disabled || !text.trim()} data-testid="composer-send">
        Send
      </button>
    </form>
  )
}

"use client"

import clsx from 'clsx'
import { type ConversationSummary } from '@/lib/hooks/use-chat'

export function ConversationList({
  conversations,
  loading,
  activeId,
  onSelect,
}: {
  conversations?: ConversationSummary[]
  loading?: boolean
  activeId: string | null
  onSelect: (id: string) => void
}) {
  if (loading) {
    return (
      <div>
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="item" style={{ opacity: 0.5 }}>
            <div className="title" style={{ width: '70%', background: '#1f2937', height: 14, borderRadius: 4 }} />
            <div className="subtitle" style={{ width: '40%', background: '#1f2937', height: 12, borderRadius: 4, marginTop: 6 }} />
          </div>
        ))}
      </div>
    )
  }

  if (!conversations || conversations.length === 0) {
    return <div style={{ padding: 12, color: '#9ca3af' }}>No conversations</div>
  }

  return (
    <div>
      {conversations.map((c) => (
        <div
          key={c.id}
          className={clsx('item', { active: c.id === activeId })}
          onClick={() => onSelect(c.id)}
          role="button"
          aria-pressed={c.id === activeId}
          data-testid={`conversation-${c.id}`}
        >
          <div className="title">{c.title}</div>
          <div className="subtitle">{new Date(c.lastMessageAt).toLocaleString()}</div>
        </div>
      ))}
    </div>
  )
}

"use client"

import { Markdown } from '@/lib/utils/markdown'

export function MessageBubble({ role, content }: { role: 'user' | 'assistant'; content: string }) {
  const isUser = role === 'user'
  return (
    <div className={`bubble ${isUser ? 'user' : 'assistant'}`}>
      {isUser ? <span>{content}</span> : <Markdown>{content}</Markdown>}
    </div>
  )
}

"use client"

import { useEffect, useRef } from 'react'
import { useChat } from '@/lib/hooks/use-chat'
import { MessageBubble } from './message-bubble'
import { Composer } from './composer'

export function ChatPanel({ conversationId }: { conversationId: string }) {
  const { messages, isLoadingMessages, isSending, typing, sendMessage, error } = useChat(conversationId)
  const listRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = listRef.current
    if (!el) return
    el.scrollTop = el.scrollHeight
  }, [messages, typing])

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div className="messages" ref={listRef}>
        {isLoadingMessages ? (
          <div style={{ color: '#9ca3af' }}>Loading messages...</div>
        ) : messages && messages.length > 0 ? (
          messages.map((m) => <MessageBubble key={m.id} role={m.role} content={m.content} />)
        ) : (
          <div style={{ color: '#9ca3af' }}>This conversation is empty. Say hello!</div>
        )}
        {typing && <div className="typing">Assistant is typing…</div>}
        {error && <div style={{ color: '#fca5a5' }}>Failed to load messages</div>}
      </div>
      <div className="composer">
        <Composer
          disabled={isSending}
          onSubmit={async (text) => {
            await sendMessage(text)
          }}
        />
      </div>
    </div>
  )
}

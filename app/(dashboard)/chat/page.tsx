"use client"

import { useState, useMemo, useEffect } from 'react'
import { ConversationList } from '@/components/chat/conversation-list'
import { ChatPanel } from '@/components/chat/chat-panel'
import { useChat } from '@/lib/hooks/use-chat'

export default function ChatPage() {
  const { conversations, isLoadingConversations } = useChat()
  const firstId = useMemo(() => conversations?.[0]?.id ?? null, [conversations])
  const [activeId, setActiveId] = useState<string | null>(firstId)

  // Sync when conversations load
  useEffect(() => {
    if (activeId == null && firstId) {
      setActiveId(firstId)
    }
  }, [activeId, firstId])

  return (
    <div className="chat-container">
      <aside className="chat-list">
        <ConversationList
          conversations={conversations}
          loading={isLoadingConversations}
          activeId={activeId}
          onSelect={(id) => setActiveId(id)}
        />
      </aside>
      <section className="chat-thread">
        {activeId ? (
          <ChatPanel conversationId={activeId} />
        ) : (
          <div style={{ padding: 24, color: '#9ca3af' }}>
            No conversations yet. Start a new one by sending a message.
          </div>
        )}
      </section>
    </div>
  )
}

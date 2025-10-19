"use client"

import useSWR, { mutate } from 'swr'
import { useMemo, useRef, useState } from 'react'

export type ConversationSummary = {
  id: string
  title: string
  lastMessageAt: string
}

export type Message = {
  id: string
  role: 'user' | 'assistant'
  content: string
  createdAt: string
}

type ChatListState = {
  conversations?: ConversationSummary[]
  isLoadingConversations: boolean
  error?: unknown
}

type ChatThreadState = {
  messages?: Message[]
  isLoadingMessages: boolean
  isSending: boolean
  typing: boolean
  sendMessage: (text: string) => Promise<void>
  error?: unknown
}

export function useChat(): ChatListState
export function useChat(conversationId: string): ChatThreadState
export function useChat(conversationId?: string) {
  const isList = !conversationId

  // Conversations list
  const { data: conversations, isLoading: isLoadingConversations, error: listError } = useSWR<ConversationSummary[]>(
    isList ? '/api/conversations' : null
  )

  // Conversation messages
  const { data: messages, isLoading: isLoadingMessages, error: threadError } = useSWR<Message[]>(
    !isList && conversationId ? `/api/conversations/${conversationId}/messages` : null
  )

  const [isSending, setIsSending] = useState(false)
  const [typing, setTyping] = useState(false)
  const idRef = useRef(0)

  async function sendMessage(text: string) {
    if (!conversationId) return
    setIsSending(true)

    const optimisticUser: Message = {
      id: `temp-user-${++idRef.current}`,
      role: 'user',
      content: text,
      createdAt: new Date().toISOString(),
    }
    const optimisticAssistant: Message = {
      id: `temp-assistant-${idRef.current}`,
      role: 'assistant',
      content: '…',
      createdAt: new Date().toISOString(),
    }

    // Optimistically update
    setTyping(true)
    await mutate(
      `/api/conversations/${conversationId}/messages`,
      Array.isArray(messages) ? [...messages, optimisticUser, optimisticAssistant] : [optimisticUser, optimisticAssistant],
      { revalidate: false }
    )

    try {
      const res = await fetch(`/api/conversations/${conversationId}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: text }),
      })
      const data = (await res.json()) as { user: Message; assistant: Message }

      await mutate(
        `/api/conversations/${conversationId}/messages`,
        (current?: Message[]) => {
          const cur = current ?? []
          // Replace the last two optimistic entries with server ones
          const base = cur.slice(0, Math.max(0, cur.length - 2))
          return [...base, data.user, data.assistant]
        },
        { revalidate: false }
      )

      // update conversations list lastMessageAt
      await mutate('/api/conversations')
    } catch (e) {
      // revert optimism
      await mutate(`/api/conversations/${conversationId}/messages`)
      console.error(e)
    } finally {
      setTyping(false)
      setIsSending(false)
    }
  }

  if (isList) {
    const res: ChatListState = {
      conversations,
      isLoadingConversations,
      error: listError,
    }
    return res
  }

  const res: ChatThreadState = {
    messages,
    isLoadingMessages,
    isSending,
    typing,
    sendMessage,
    error: threadError,
  }
  return res
}

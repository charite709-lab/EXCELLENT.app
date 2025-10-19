import { type Message } from '@/lib/hooks/use-chat'

export type Conversation = {
  id: string
  title: string
  lastMessageAt: string
}

type Store = {
  conversations: Conversation[]
  messages: Record<string, Message[]>
}

const store: Store = {
  conversations: [],
  messages: {},
}

let seeded = false

export function seed() {
  if (seeded) return
  const now = Date.now()
  const convs: Conversation[] = [
    { id: 'c1', title: 'Welcome', lastMessageAt: new Date(now - 1000 * 60 * 60).toISOString() },
    { id: 'c2', title: 'Project Ideas', lastMessageAt: new Date(now - 1000 * 60 * 30).toISOString() },
  ]
  store.conversations = convs
  store.messages['c1'] = [
    { id: 'm1', role: 'assistant', content: 'Hello! How can I help you today?', createdAt: new Date(now - 1000 * 60 * 60).toISOString() },
  ]
  store.messages['c2'] = [
    { id: 'm2', role: 'user', content: 'Share some ideas for a weekend project.', createdAt: new Date(now - 1000 * 60 * 31).toISOString() },
    { id: 'm3', role: 'assistant', content: '- Build a to-do app\n- Create a personal website\n- Experiment with a chat UI', createdAt: new Date(now - 1000 * 60 * 30).toISOString() },
  ]
  seeded = true
}

export function getConversations() {
  seed()
  return store.conversations.sort((a, b) => b.lastMessageAt.localeCompare(a.lastMessageAt))
}

export function getMessages(id: string) {
  seed()
  return store.messages[id] ?? []
}

export function addMessage(id: string, content: string) {
  seed()
  const list = store.messages[id] ?? []
  const now = new Date().toISOString()
  const user: Message = { id: `m${Math.random().toString(36).slice(2)}`, role: 'user', content, createdAt: now }
  const assistant: Message = {
    id: `m${Math.random().toString(36).slice(2)}`,
    role: 'assistant',
    content: `Thanks for your message: ${content}\n\nThis is a stubbed response.`,
    createdAt: new Date(Date.now() + 500).toISOString(),
  }
  store.messages[id] = [...list, user, assistant]
  const conv = store.conversations.find((c) => c.id === id)
  if (conv) conv.lastMessageAt = new Date().toISOString()
  return { user, assistant }
}

import { render, screen, fireEvent } from '@testing-library/react'
import { ConversationList } from '@/components/chat/conversation-list'

const data = [
  { id: 'a', title: 'Alpha', lastMessageAt: new Date().toISOString() },
  { id: 'b', title: 'Beta', lastMessageAt: new Date(Date.now() - 1000).toISOString() },
]

test('renders empty state', () => {
  render(<ConversationList conversations={[]} loading={false} activeId={null} onSelect={() => {}} />)
  expect(screen.getByText(/No conversations/i)).toBeInTheDocument()
})

test('selects conversation on click', () => {
  const onSelect = vi.fn()
  render(<ConversationList conversations={data} loading={false} activeId={'a'} onSelect={onSelect} />)

  const item = screen.getByTestId('conversation-b')
  fireEvent.click(item)
  expect(onSelect).toHaveBeenCalledWith('b')
})

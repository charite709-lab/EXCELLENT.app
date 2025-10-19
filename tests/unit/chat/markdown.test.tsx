import { render, screen } from '@testing-library/react'
import { MessageBubble } from '@/components/chat/message-bubble'

it('renders markdown for assistant messages', () => {
  render(<MessageBubble role="assistant" content={"Hello **World** with `code`"} />)
  const word = screen.getByText('World')
  expect(word.tagName.toLowerCase()).toBe('strong')
  const code = screen.getByText('code')
  expect(code.tagName.toLowerCase()).toBe('code')
})

it('renders plain text for user messages', () => {
  render(<MessageBubble role="user" content={'Hello **World**'} />)
  const text = screen.getByText('Hello **World**')
  expect(text).toBeInTheDocument()
})

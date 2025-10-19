import { test, expect } from '@playwright/test'

const assistantStub = {
  user: { id: 'u1', role: 'user', content: 'Hello e2e', createdAt: new Date().toISOString() },
  assistant: { id: 'a1', role: 'assistant', content: 'Assistant stub response', createdAt: new Date().toISOString() },
}

test('navigate to chat, select conversation, send message', async ({ page }) => {
  await page.goto('/chat')

  // Conversations should load
  await expect(page.getByText('Project Ideas')).toBeVisible()

  // Select first conversation explicitly
  await page.getByTestId('conversation-c1').click()

  // Intercept POST to stub assistant response
  await page.route('**/api/conversations/*/messages', async (route) => {
    if (route.request().method() === 'POST') {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(assistantStub),
      })
      return
    }
    await route.continue()
  })

  await page.getByTestId('composer-textarea').fill('Hello e2e')
  await page.getByTestId('composer-send').click()

  await expect(page.getByText('Hello e2e')).toBeVisible()
  await expect(page.getByText('Assistant stub response')).toBeVisible()
})

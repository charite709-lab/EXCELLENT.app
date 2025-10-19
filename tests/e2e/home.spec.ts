import { test, expect } from '@playwright/test';

// Smoke test: home page loads and theme toggle works

test('home page loads and theme toggles', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Welcome' })).toBeVisible();

  const html = page.locator('html');
  const before = await html.getAttribute('class');

  const toggle = page.getByRole('button', { name: 'Toggle theme' });
  await expect(toggle).toBeVisible();

  await toggle.click();
  const after = await html.getAttribute('class');

  expect(before).not.toEqual(after);
});

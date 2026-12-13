import { test, expect } from '@playwright/test';

test('loads with the right content and no console errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  await page.goto('/');
  await expect(page).toHaveTitle('Vishakha Bisen — I make AI agents prove it.');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Vishakha Bisen');
  await expect(page.locator('.hero-title')).toHaveText('I make AI agents prove it.');
  expect(await page.locator('.hero-name').evaluate(el => getComputedStyle(el).fontFamily)).toContain('Anton');
  await expect(page.locator('#terminal-body .t-line').first()).toBeVisible();
  await expect(page.getByText('Soujanya')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('all GitHub links point to vish-2204', async ({ page }) => {
  await page.goto('/');
  const hrefs = await page.locator('a[href*="github.com"]').evaluateAll(links => links.map(link => (link as HTMLAnchorElement).href));
  expect(hrefs.length).toBeGreaterThan(0);
  for (const href of hrefs) expect(href).toMatch(/^https:\/\/github\.com\/vish-2204(\/|$)/);
  await expect(page.locator('a[href="https://ai-purchasing-agent-i251.onrender.com"]').first()).toBeVisible();
});

test('work tabs switch by click and keyboard', async ({ page }) => {
  await page.goto('/');
  const first = page.getByRole('tab', { name: /Coding-agent evaluation/ });
  const second = page.getByRole('tab', { name: /Multimodal benchmarking/ });
  await expect(page.locator('#panel-eval')).toBeVisible();
  await second.click();
  await expect(second).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('#panel-multi')).toBeVisible();
  await expect(page.locator('#panel-eval')).toBeHidden();
  await second.press('ArrowUp');
  await expect(first).toBeFocused();
  await expect(first).toHaveAttribute('aria-selected', 'true');
  await first.press('End');
  await expect(page.getByRole('tab', { name: /LLM fine-tuning/ })).toBeFocused();
});

test('filters show the right projects', async ({ page }) => {
  await page.goto('/');
  const visible = () => page.locator('.project-card:not([hidden])');
  await expect(visible()).toHaveCount(4);
  await page.getByRole('button', { name: /AI & ML/ }).click();
  await expect(visible()).toHaveCount(3);
  await expect(page.locator('#filter-status')).toHaveText('3 projects shown.');
  await page.getByRole('button', { name: /^Web/ }).click();
  await expect(visible()).toHaveCount(1);
  await expect(page.locator('#filter-status')).toHaveText('1 project shown.');
  await page.getByRole('button', { name: /^All/ }).click();
  await expect(visible()).toHaveCount(4);
});

test('project dialog opens with links and returns focus when closed', async ({ page }) => {
  await page.goto('/');
  const opener = page.locator('.project-open[data-project="pip"]');
  await opener.click();
  const dialog = page.getByRole('dialog');
  await expect(dialog.getByRole('heading', { name: 'Pip — AI Purchasing Agent' })).toBeVisible();
  await expect(dialog.getByRole('link', { name: /Open the live app/ })).toHaveAttribute('href', 'https://ai-purchasing-agent-i251.onrender.com');
  await expect(dialog.getByRole('link', { name: /View source on GitHub/ })).toHaveAttribute('href', 'https://github.com/vish-2204/ai-purchasing-agent');
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(opener).toBeFocused();

  await page.locator('.project-open[data-project="taskly"]').click();
  await expect(dialog.getByRole('link', { name: /View source on GitHub/ })).toHaveAttribute('href', 'https://github.com/vish-2204/team-task-manager');
  await expect(dialog.getByRole('link', { name: /Open the live app/ })).toHaveCount(0);
  await dialog.getByRole('button', { name: 'Close project details' }).click();
  await expect(dialog).toBeHidden();
});

for (const width of [375, 768, 1440]) {
  test(`no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

test('mobile menu opens, navigates and closes', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('/');
  const toggle = page.getByRole('button', { name: 'Open menu' });
  await expect(page.locator('.nav')).toBeHidden();
  await toggle.click();
  const menu = page.getByRole('navigation', { name: 'Mobile navigation' });
  await expect(menu).toBeVisible();
  await menu.getByRole('link', { name: /Projects/ }).click();
  await expect(menu).toBeHidden();
  await expect(page).toHaveURL(/#projects$/);
});

test('reduced motion shows the full terminal and the first role without animating', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('#terminal-body .t-line')).toHaveCount(10);
  await expect(page.locator('#role-typer')).toHaveText('evaluates coding agents');
  await expect(page.locator('.project-card').first()).toHaveCSS('opacity', '1');
});

test('résumé lists current projects and links to vish-2204', async ({ page }) => {
  await page.goto('/resume.html');
  await expect(page.getByRole('heading', { name: /Pip: AI Purchasing Agent/ })).toBeVisible();
  await expect(page.getByRole('link', { name: /^Live: ai-purchasing-agent/ })).toHaveAttribute('href', 'https://ai-purchasing-agent-i251.onrender.com');
  const hrefs = await page.locator('a[href*="github.com"]').evaluateAll(links => links.map(link => (link as HTMLAnchorElement).href));
  for (const href of hrefs) expect(href).toMatch(/^https:\/\/github\.com\/vish-2204(\/|$)/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
});

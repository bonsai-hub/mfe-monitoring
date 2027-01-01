import { expect, test } from '@playwright/test';

test('la page du dashboard affiche un titre', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});

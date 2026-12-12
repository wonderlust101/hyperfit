import { expect, test } from '@playwright/test';

test('a signed-out visit to / ends on the login page', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveURL(/\/login$/);
    await expect(page.getByRole('heading', { name: 'Start Working Out Today!' })).toBeVisible();
});

import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
await page.goto('https://moventai-sdet-practice-app.vercel.app/');
await page.getByRole('link', { name: 'Register' }).click();
await page.getByTestId('input-name').click();
await page.getByTestId('input-name').fill('Dhanraj');
await page.getByTestId('input-name').press('Tab');
await page.getByTestId('input-email').fill('kdhanraj21@gmail.com');
await page.getByTestId('input-email').press('Tab');
await page.getByTestId('input-password').fill('Test@123');
await page.getByTestId('btn-submit').click();

await page.pause();
// validate 
await expect(page.getByRole('heading', { name: 'Your account' })).toHaveText('Your account');
});
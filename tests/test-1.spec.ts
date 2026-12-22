import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://moventai-sdet-practice-app.vercel.app/');
  await expect(page.getByRole('heading')).toContainText('Welcome to the moventAI Practice App');
  await page.getByRole('main').getByRole('link', { name: 'Log in' }).click();
  await expect(page.getByTestId('btn-submit')).toBeVisible();
  await page.getByTestId('input-email').click();
  await page.getByTestId('input-email').fill('test');
  await page.getByTestId('input-email').click();
  await page.getByTestId('input-email').fill('qa.demo@moventai.com');
  await page.getByTestId('input-password').click();
  await page.getByTestId('input-password').fill('Password1!');
  await page.getByTestId('btn-submit').click();
  await expect(page.getByRole('heading', { name: 'Your account' })).toBeVisible();
  await expect(page.getByTestId('btn-logout')).toBeVisible();
});

/**
 * Register
 * /api/auth/register
 * POST
 * 201
 * Request - {"name":"test user30","email":"test_user30@abc.com","password":"Password1!"}
 * 
 * Response - {"id":52,"email":"test_user30@abc.com","name":"test user30","role":"student"}
 * 
 * Login
 * /api/auth/login
 * POST
 * 200
 * Request - {"email":"test_user30@abc.com","password":"Password1!"}
 * 
 * Response - {"id":52,"email":"test_user30@abc.com","name":"test user30","role":"student"}
 */


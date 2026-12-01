import {test, expect} from '@playwright/test';

test('Hover the mouse point', async({page}) => {
    await page.goto("https://moventai-sdet-practice-app.vercel.app/");
    await page.getByTestId('nav-link-playground').click();
    await page.getByTestId('link-new-tab').click({
      button: 'right',
    }); 
    await page.waitForTimeout(3_000);
    await expect(page.getByTestId('link-new-tab')).toHaveText('Open Home page in a new tab');
})
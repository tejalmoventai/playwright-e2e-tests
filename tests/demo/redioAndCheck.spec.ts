import {test, expect} from '@playwright/test';

test('Click on redio button and check the checkbox', async({page}) => {
    await page.goto("https://moventai-sdet-practice-app.vercel.app/");
    await page.getByTestId('nav-link-playground').click();

    // click on redio button
    await page.getByTestId('radio-playwright').click();
    await page.setDefaultTimeout(3_000)
    await page.getByTestId('radio-selenium').click();

    //click on Checkbox
    await page.getByTestId('checkbox-chromium').check();
    await page.getByTestId('checkbox-firefox').check();
    await page.getByTestId('checkbox-mobile-safari').check();
})
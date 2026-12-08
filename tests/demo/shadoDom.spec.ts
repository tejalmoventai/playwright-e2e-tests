import { test, expect } from "@playwright/test";

test("Test ShadoDom", async ({ page }) => {
  await page.goto("https://moventai-sdet-practice-app.vercel.app/");
  await page.getByTestId("nav-link-playground").click();
  await expect.soft(page).toHaveURL(/.\playground/);

  await page.getByTestId("rating-widget").getByTestId('rating-star-3').click();
  await expect.soft(page.getByTestId('rating-widget-value')).toHaveText('Current rating: 3');
  await page.pause();
});

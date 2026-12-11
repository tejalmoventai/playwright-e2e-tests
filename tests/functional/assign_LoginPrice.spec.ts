import { test, expect } from "@playwright/test";
import 'dotenv/config';

/**
 * Assignment
 * 1. Login user with existing cread.
 * 2. Navigate to Shop
 * 3. Get list of product with it's price
 * 4. Assert that all products have non-zero dollor value
 */

test("Validate user login sucessfully", async ({ page }) => {
  await page.goto("https://moventai-sdet-practice-app.vercel.app/");
  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "Log in" })
    .click();
  await page.getByTestId("input-email").fill(process.env.MOVE_USERNAME);
  await page.getByTestId("input-password").fill(process.env.MOVE_PASSWORD);
  await page.getByTestId("btn-submit").click();
  await expect(page).toHaveURL(/.*\/account/);
  await expect(page.getByTestId("btn-logout")).toBeVisible();

  // Navigate to Shop
  await page.getByTestId("nav-link-shop").click();
  await expect(page.locator('[data-testid*= "shop-product-name"]').first()).toBeVisible();
  const ProductName = await page.locator('[data-testid*= "shop-product-name"]').allTextContents();
  console.log(ProductName);

  const productPrice = await page.locator('[data-testid*= "shop-product-price"]').allTextContents();
  const ProdPriceList = productPrice
    .map((text) => parseFloat(text.replace("$", "")))
    .filter((num) => num <= 0); // it is validate if the price less than '0' then fail the test as it wrong price.

  expect(ProdPriceList).toHaveLength(0);
  //console.log(ProdPriceList);
});

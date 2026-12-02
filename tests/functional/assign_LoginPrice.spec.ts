import{test, expect} from '@playwright/test';
/**
 * Assignment
 * 1. Login user with existing cread.
 * 2. Navigate to Shop 
 * 3. Get list of product with it's price
 * 4. Assert that all products have non-zero dollor value
 */

test('Validate user login sucessfully', async({page})=> {
    await page.goto("https://moventai-sdet-practice-app.vercel.app/");
    await page
      .getByRole("navigation", { name: "Main navigation" })
      .getByRole("link", { name: "Log in" })
      .click();
    await page.getByTestId("input-email").fill("abc123@gmail.com");
    await page.getByTestId("input-password").fill("Test@123");
    await page.getByTestId("btn-submit").click();
    await page.waitForTimeout(3_000);

    // Navigate to Shop
    await page.getByTestId('nav-link-shop').click();
    const ProductName = await page.locator('[data-testid*= "shop-product-name"]').allTextContents()
    //  const ProdNameList = (await ProductName.textContent())
    // .map((text) => text.trim())
    // .filter((text) => text.length > 0);
    //const productPrice = await page.getByTestId('shop-product-price').textContent();
    console.log(ProductName);
})
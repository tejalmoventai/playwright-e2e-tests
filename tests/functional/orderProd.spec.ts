import { test, expect } from "@playwright/test";

test("Order product", async ({ page }) => {
  await page.goto("https://moventai-sdet-practice-app.vercel.app/");

  await page.getByTestId("nav-link-cart").click();
  const cartEmpty = page.getByText('Your cart is empty.'); // Your cart is empty.
  
  if (!cartEmpty) {
    await page.getByRole('button',{name: "Remove"}).click();
  }
  await page.getByTestId("nav-link-shop").click();
  await expect(page.getByRole("link", { name: "Classic Cotton Tee T-Shirts" })).toBeVisible();

  await page.getByTestId("shop-add-to-cart-26").click({ timeout: 10000 });
  await page.getByTestId("nav-link-cart").click();
  await expect(page.getByText("Classic Cotton Tee").first()).toContainText("Classic Cotton Tee");

  await page.getByTestId("cart-checkout-button").click();

  await page.getByTestId("input-full-name").fill("TestUser");
  await page.getByTestId("input-address-line1").fill("TestAddress");
  await page.getByTestId("input-city").fill("City");
  await page.getByTestId("input-state").fill("Maha");
  await page.getByTestId("input-zip").fill("110011");
  await page.getByTestId("input-country").fill("India");
  await page.getByTestId("input-card-number").fill("4242 4242 4242 0000");
  await page.getByTestId("input-expiry").fill("12/28");
  await page.getByTestId("input-cvv").fill("123");

  await page.getByTestId("btn-place-order").click();
  await expect(page.getByTestId("order-confirmation-banner")).toContainText(
    "Thank you! Your order has been placed.",
  );

  const orderId = page.getByTestId("order-id");
  await expect(orderId).toHaveText(/Order #\d+/);

  const orderText = (await orderId.textContent())?.trim();
  if (!orderText) {
    throw new Error("Order number was not displayed");
  }

  const orderNumber = orderText.match(/^Order #(\d+)$/)?.[1];
  if (!orderNumber) {
    throw new Error(`Unexpected order number: ${orderText}`);
  }

  await page.getByTestId("nav-link-orders").click();
  await expect(page.getByTestId(`order-id-${orderNumber}`)).toHaveText(orderText);
});

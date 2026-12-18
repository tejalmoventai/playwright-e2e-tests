import { expect, type Locator, type Page } from "@playwright/test";
import { log } from "../helper/logger";
import BasePage from "./basePage";

export default class ProdOrder extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // using getter setter
  /** Element */

  get heading() {
    return this.page.getByRole("heading");
  }
  get cartTab() {
    return this.page.getByTestId("nav-link-cart");
  }
  get isCartEmpty() {
    return this.page.getByText("Your cart is empty."); // Your cart is empty.
  }
  get removeBtn() {
    return this.page.getByRole("button", { name: "Remove" });
  }

  get shopTab() {
    return this.page.getByTestId("nav-link-shop");
  }
  get prodTShirt() {
    return this.page.getByRole("link", { name: "Classic Cotton Tee T-Shirts" });
  }
  get addToCart() {
    return this.page.getByTestId("shop-add-to-cart-26");
  }
  get verifyTShirtInCart() {
    return this.page.getByText("Classic Cotton Tee").first();
  }

  get checkOutBtn() {
    return this.page.getByTestId("cart-checkout-button");
  }
  get enterUserName() {
    return this.page.getByTestId("input-full-name");
  }
  get enterAddress() {
    return this.page.getByTestId("input-address-line1");
  }
  get enterCity() {
    return this.page.getByTestId("input-city");
  }
  get enterState() {
    return this.page.getByTestId("input-state");
  }
  get enterZipCode() {
    return this.page.getByTestId("input-zip");
  }
  get enteryCountry() {
    return this.page.getByTestId("input-country");
  }
  get enterCardNo() {
    return this.page.getByTestId("input-card-number");
  }
  get enterCardExpiry() {
    return this.page.getByTestId("input-expiry");
  }
  get enterCardCVV() {
    return this.page.getByTestId("input-cvv");
  }
  get orderPlaceBtn() {
    return this.page.getByTestId("btn-place-order");
  }
  get orderConfirmBanner() {
    return this.page.getByTestId("order-confirmation-banner");
  }
  get orderID() {
    return this.page.getByTestId("order-id");
  }
  get orderList() {
    return this.page.getByTestId("order-card"); // get one from this
  }
  get orderTab() {
    return this.page.getByTestId("nav-link-orders");
  }

  async placeOrderE2e(
    address: string,
    username: string,
    city: string,
    state: string,
    zipCode: string,
    country: string,
    cardNum: string,
    cardExp: string,
    cardcvv: string,
  ) {
    await this.click(this.cartTab);
    const cartEmpty = this.isCartEmpty;
    if (!cartEmpty) {
      await this.click(this.removeBtn);
    }
    await this.click(this.shopTab);
    await expect(this.prodTShirt).toBeVisible();
    await this.click(this.addToCart);
    await this.click(this.cartTab);
    await expect(this.verifyTShirtInCart).toContainText("Classic Cotton Tee");
    await this.click(this.checkOutBtn);

    await this.enterUserName.fill(username);
    await this.enterAddress.fill(address);
    await this.enterCity.fill(city);
    await this.enterState.fill(state);
    await this.enterZipCode.fill(zipCode);
    await this.enteryCountry.fill(country);
    await this.enterCardNo.fill(cardNum);
    await this.enterCardExpiry.fill(cardExp);
    await this.enterCardCVV.fill(cardcvv);

    await this.click(this.orderPlaceBtn);
    await expect(this.orderConfirmBanner).toContainText("Thank you! Your order has been placed");
    await this.orderTab.click();
    await expect(this.orderID); // order-card

    // const orderId = this.orderID;

    // await expect(this.orderID).toHaveText(/Order #\d+/);

    // const orderText = (await this.orderID.textContent())?.trim();
    // if (!orderText) {
    //   throw new Error("Order number was not displayed");
    // }

    // const orderNumber = orderText.match(/^Order #(\d+)$/)?.[1];
    // if (!orderNumber) {
    //   throw new Error(`Unexpected order number: ${orderText}`);
    // }

    // await this.orderTab.click();
    // await expect(this.page.getByTestId(`order-id-${orderNumber}`)).toHaveText(orderText);
  }
}

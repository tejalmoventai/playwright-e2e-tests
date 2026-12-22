import { expect, type Locator, type Page } from "@playwright/test";
import { log } from "../helpers/logger";

export default class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Navigate to a page
  async navigateTo(url: string) {
    await log("info", `Navigating to the URL: ${url}`);
    await this.page.goto(url);
  }

  // Click action
  async click(ele: Locator) {
    try {
      await expect(ele).toBeVisible({ timeout: 10_000 }); //
      await ele.click();
    } catch (error) {
      await log("error", `Failed to click element: ${ele.toString()}, Original error: ${error}`);
      throw error;
    }
  }

  // Type action
  async typeInto(ele: Locator, text: string) {
    try {
      await expect(ele).toBeVisible({ timeout: 10_000 }); //
      await ele.fill(text);
    } catch (error) {
      await log(
        "error",
        `Failed to type into element: ${ele.toString()}, Original error: ${error}`,
      );
      throw error;
    }
  }
}

import { expect, type Locator, type Page } from "@playwright/test";
import { log } from "../helper/logger";
import BasePage from "./basePage";

export default class HomePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // using getter setter
  /** Element */

  get heading() {
    return this.page.getByRole("heading");
  }
  get loginTab() {
    return this.page.getByRole("main").getByRole("link", { name: "Log in" });
  }
  get submitLoginBtn() {
    return this.page.getByTestId("btn-submit");
  }
  get emailInputBox() {
    return this.page.getByTestId("input-email");
  }
  get passwordInputBox() {
    return this.page.getByTestId("input-password");
  }
  get yourAccountHeading() {
    return this.page.getByRole("heading", { name: "Your account" });
  }
  get logoutBtn() {
    return this.page.getByTestId("btn-logout");
  }
  get errorMsgLable() {
    return this.page.getByTestId("error-message");
  }
  get registerLink() {
    return this.page.getByRole("paragraph").getByRole("link", { name: "Register" });
  }
  get createAccountHeading() {
    return this.page.getByRole("heading", { name: "Create your account" });
  }

  /** Actions */
  async loginToMoventAiApp(url: string, username: string, password: string) {
    await this.navigateTo(url);
    await expect(this.page).toHaveURL(url);
    await expect(this.heading).toContainText("Welcome to the moventAI Practice App");
    await this.click(this.loginTab);
    await expect(this.submitLoginBtn).toBeVisible();
    await this.typeinto(this.emailInputBox, username);
    await this.typeinto(this.passwordInputBox, password);
    await this.click(this.submitLoginBtn);

    //   // Validation the login successful or not
    //   await expect(this.yourAccountHeading).toBeVisible();
    //   await expect(this.logoutBtn).toBeVisible();
  }
}

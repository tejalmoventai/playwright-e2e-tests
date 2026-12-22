import { expect, type Locator, type Page } from "@playwright/test";
import { log } from "../helpers/logger";
import BasePage from "./base.page";

export default class HomePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  /** Elements */
  get heading() {
    return this.page.getByRole("heading");
  }
  get firstLoginBtn() {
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
  get errorMessageLabel() {
    return this.page.getByTestId("error-message");
  }
  get registerLink() {
    return this.page.getByRole("paragraph").getByRole("link", { name: "Register" });
  }
  get createYourAccountHeading() {
    return this.page.getByRole("heading", { name: "Create your account" });
  }

  /** Page Actions */
  async loginToMoventAIApp(url: string, userName: string, password: string) {
    await log("info", `Login to ${url}`);
    await this.navigateTo(url);
    await expect(this.heading).toContainText("Welcome to the moventAI Practice App");
    await this.click(this.firstLoginBtn);
    await expect(this.submitLoginBtn).toBeVisible();
    await this.typeInto(this.emailInputBox, userName);
    await this.typeInto(this.passwordInputBox, password);
    await this.click(this.submitLoginBtn);
  }
}

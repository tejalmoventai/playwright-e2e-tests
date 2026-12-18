import { expect, type Page } from "@playwright/test";
import { log } from "../helper/logger";
import BasePage from "./basePage";

type AppointmentData = {
  testID: string;
  facility: string;
  hcp: string;
  visitDate: string;
};

export default class BookAppointment extends BasePage {
  constructor(page: Page, private appdata: AppointmentData) {
    super(page);
  }

  // using getter setter
  /** Element */

  get makeAppointLink() {
    return this.page.getByRole("link", { name: "Make Appointment" });
  }
  get enterUsername() {
    return this.page.getByLabel("Username");
  }
  get enterPassword() {
    return this.page.getByLabel("Password");
  }
  get loginBtn() {
    return this.page.getByRole("button", { name: "Login" });
  }
  get selectFacility() {
    return this.page.getByLabel("Facility");
  }
  get radioBtn() {
    return this.page.getByRole("radio", { name: this.appdata.hcp });
  }
  get visitDate() {
    return this.page.getByRole("textbox", { name: "Visit Date (Required)" });
  }
  get enterComment() {
    return this.page.getByRole("textbox", { name: "Comment" });
  }
  get bookAppBtn() {
    return this.page.getByRole("button", { name: "Book Appointment" });
  }

  // Actions
  async bookAppointment(url: string, username: string, password: string) {
    await this.navigateTo(url);
    await expect(this.page).toHaveURL(url);
    await expect(this.makeAppointLink).toBeVisible()
    
    await this.click(this.makeAppointLink);
    await this.enterUsername.fill(username);
    await this.enterPassword.fill(password);
    await this.click(this.loginBtn);
    await log("info", "Login successful");

    await this.selectFacility.selectOption(this.appdata.facility);
    await this.click(this.radioBtn);
    await this.visitDate.fill(this.appdata.visitDate);
    await this.visitDate.press("Enter");
    await this.enterComment.fill("Test Comment");
    await this.click(this.bookAppBtn);
  }
}

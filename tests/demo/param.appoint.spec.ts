import { test, expect } from "@playwright/test";
// import TestData from "../../data/test-data";
import fileHelper from "../helper/file_helper";
import path from "path";

const csvFilePath = path.resolve(`${process.cwd()}/data/makeAppoint.csv`);
const makeAppTestdata = fileHelper(csvFilePath);
// const makeAppTestdata = TestData.makeAppointTestData();

for (const appdata of makeAppTestdata) {
  test.describe("Make appointment", () => {
    test(`${appdata.testID} Make Appointment`, async ({ page }) => {
      await page.goto("https://katalon-demo-cura.herokuapp.com/");
      await page.getByRole("link", { name: "Make Appointment" }).click();
      await page.getByLabel("Username").click();
      await page.getByLabel("Username").fill(process.env.APPO_USERNAME);
      await page.getByLabel("Password").fill(process.env.APPO_PASSWORD);
      await page.getByRole("button", { name: "Login" }).click();

      //Get cookies
      process.env.LOGIN_COOKIES = JSON.stringify(await page.context().cookies());
      // console.log(process.env.LOGIN_COOKIES);

      await page.getByLabel("Facility").selectOption(appdata.facility);
      await page.getByRole("radio", { name: appdata.hcp }).check();
      await page.getByRole("textbox", { name: "Visit Date (Required)" }).fill(appdata.visitDate);
      await page.getByRole("textbox", { name: "Visit Date (Required)" }).press("Enter");

      await page.getByRole("textbox", { name: "Comment" }).fill("Test Commetn.");
      await page.getByRole("button", { name: "Book Appointment" }).click();
      await expect(page.locator("h2")).toContainText("Appointment Confirmation");
    });
  });
}

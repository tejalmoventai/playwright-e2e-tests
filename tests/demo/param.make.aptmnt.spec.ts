import { test, expect, devices } from "@playwright/test";
//import TestData from "../../data/test-data";
import fileHelper from "../helpers/file-helper";
import path from "path"

const csvFilePath = path.resolve(`${process.cwd()}/data/functional/make-apnmnt-test-data.csv`)

const makeAppTestData = fileHelper.readCSV(csvFilePath)

console.log(makeAppTestData)

//const makeAppTestData = TestData.makeAppointmentTestData();

for (const apptData of makeAppTestData) {
  test.describe("Make apnmnt", () => {
    test(`${apptData.testID}: Should do apnmnt`, async ({ page }) => {
      await page.goto("https://katalon-demo-cura.herokuapp.com/");
      await page.getByRole("link", { name: "Make Appointment" }).click();
      await page.getByLabel("Username").fill("John Doe");
      await page.getByLabel("Password").fill("ThisIsNotAPassword");
      await page.getByRole("button", { name: "Login" }).click();

      await page.getByLabel("Facility").selectOption(apptData.facility);
      await page.getByRole("checkbox", { name: "Apply for hospital readmission" }).check();
      await page.getByText(apptData.hcp).check();
      await page.getByRole("textbox", { name: "Visit Date (Required)" }).click();
      await page.getByRole("textbox", { name: "Visit Date (Required)" }).fill(apptData.visitDate);
      await page.getByRole("textbox", { name: "Visit Date (Required)" }).press("Enter");

      await page.getByRole("textbox", { name: "Comment" }).fill("text comment");
      await page.getByRole("button", { name: "Book Appointment" }).click();
      await expect(page.locator("h2")).toContainText("Appointment Confirmation");
    });
  });
}

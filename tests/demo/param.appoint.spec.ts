import { test, expect } from "@playwright/test";
import TestData from "../../data/test-data";
import 'dotenv/config';

const makeAppTestdata = TestData.makeAppointTestData();

for( const appdata of makeAppTestdata){

test.describe("Make appointment", () => {
  test(`${appdata.testID} Make Appointment`, async ({ page }) => {
    await page.goto("https://katalon-demo-cura.herokuapp.com/");
    await page.getByRole("link", { name: "Make Appointment" }).click();
    await page.getByLabel("Username").click();
    await page.getByLabel("Username").fill(process.env.APP_USERNAME);
    await page.getByLabel("Password").fill(process.env.APP_PASSWORD);
    await page.getByRole("button", { name: "Login" }).click();

    //
    await page.getByLabel("Facility").selectOption(appdata.facility);
    await page.getByRole("radio", { name: appdata.hcp }).check();
    await page.getByRole("textbox", { name: "Visit Date (Required)" }).fill(appdata.visitDate);
    await page.getByRole("textbox", { name: "Visit Date (Required)" }).press("Enter");

    await page.getByRole('textbox', { name: 'Comment' }).fill('Test Commetn.');
    await page.getByRole('button', { name: 'Book Appointment' }).click();
    await expect(page.locator('h2')).toContainText('Appointment Confirmation');
  });
});
}
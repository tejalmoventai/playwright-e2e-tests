import { test, expect } from "@playwright/test";
import BookAppointment from "../page-objects/bookAppoint";
import fileHelper from "../helper/csvfile_helper";
import path from "path";

const csvFilePath = path.resolve(process.cwd(), "data/makeAppoint.csv");
const makeAppTestdata = fileHelper(csvFilePath);
const url = "https://katalon-demo-cura.herokuapp.com/";

for (const appdata of makeAppTestdata) {
  test(`${appdata.testID} Verify user can book appointment`, async ({ page }) => {
    const bookingApp = new BookAppointment(page, appdata);

    await bookingApp.bookAppointment(
      url,
      process.env.APPO_USERNAME!,
      process.env.APPO_PASSWORD!
    );

    await expect(page.locator("h2")).toContainText("Appointment Confirmation");
  });
}
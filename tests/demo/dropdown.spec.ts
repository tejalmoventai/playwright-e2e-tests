import { test, expect } from "@playwright/test";

test("Retrive the option data", async ({ page }) => {
  await page.goto("https://katalon-demo-cura.herokuapp.com/");
  await page.getByRole("link", { name: "Make Appointment" }).click();
  await page.getByLabel("Username").click();
  await page.getByLabel("Username").fill("John Doe");
  await page.getByLabel("Password").fill("ThisIsNotAPassword");
  await page.getByRole("button", { name: "Login" }).click();

//   await page.getByLabel("Facility").selectOption("Hongkong CURA Healthcare Center");
//   await page.waitForTimeout(1000);
//   await page.getByLabel("Facility").selectOption("Seoul CURA Healthcare Center");
//   await page.waitForTimeout(1000);
//   await page.getByLabel("Facility").selectOption("Tokyo CURA Healthcare Center");
//   await page.waitForTimeout(1000);

  // using Map and filter function check the equal value of Options
  const dropdownOptions1 = page.getByLabel("Facility").locator("option");
  const dropdownOptionsEleText = (await dropdownOptions1.allTextContents())
    .map((text) => text.trim())
    .filter((text) => text.length > 0);

  //   const dropdownOptions = await page.getByLabel("Facility").locator("option").all();
  //   console.log(dropdownOptions);
  //   const listOfOptions = [];
  const options = [
    "Tokyo CURA Healthcare Center",
    "Hongkong CURA Healthcare Center",
    "Seoul CURA Healthcare Center",
  ];

  //   for (let ele of dropdownOptions) {
  //     let eleText = await ele.textContent();
  //     console.log(`List of Option after iterate: ${eleText}`)
  //     if (eleText) {
  //       listOfOptions.push(eleText.trim());
  //     }
  //   }

  //   console.log(`>>>List of Options ${listOfOptions}`);
  //   expect(listOfOptions).toEqual(options);

  expect(dropdownOptionsEleText).toEqual(options);
});

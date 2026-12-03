import { test, expect } from "@playwright/test";

test("Should load homepage with correct title", async ({ page }) => {
  //1. Go to the home page
  await page.goto("https://moventai-sdet-practice-app.vercel.app/");
  //2. Assert if the title is correct
  await expect(page).toHaveTitle("moventAI Practice App");
  //3. Assert header text
  await expect(page.locator("//h1")).toHaveText("Welcome to the moventAI Practice App");
});

test.only("Should do something", async ({ page }) => {
  await page.goto("https://moventai-sdet-practice-app.vercel.app/");

  // await expect(page.getByRole("heading")).toContainText("Welcome to the moventAI Practice App");
  let loginBtn = page.getByRole("main").getByRole("link", { name: "M" });

  //  console.log(typeof loginBtn)
  //  console.log(`>>>>>> ${JSON.stringify(loginBtn)} >>>>>>`)
  await loginBtn.click();
  await expect(page.getByTestId("btn-submit")).toBeVisible();

  // await page.getByRole("main").getByRole("link", { name: "Log in" }).click();
});

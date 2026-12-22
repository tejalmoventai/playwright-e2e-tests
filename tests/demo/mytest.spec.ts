import { test, expect, devices } from "@playwright/test";
import constants from "../../data/constants.json";
import { log } from "../helpers/logger";

test("Should load homepage with correct title", async ({ page }) => {
  //1. Go to the home page
  await page.goto("https://moventai-sdet-practice-app.vercel.app/");
  await log("info", "Launching the web app");
  //2. Assert if the title is correct
  await expect(page).toHaveTitle("moventAI Practice App");
  //3. Assert header text
  await expect(page.locator("//h1")).toHaveText("Welcome to the moventAI Practice App");
  await log("warn", "Some issue while Launching the web app");
  await log("error", "The page did not load");
});

test("Should do something", async ({ page }) => {
  await page.goto("https://moventai-sdet-practice-app.vercel.app/");

  // await expect(page.getByRole("heading")).toContainText("Welcome to the moventAI Practice App");
  let loginBtn = page.getByRole("main").getByRole("link", { name: "M" });

  //  console.log(typeof loginBtn)
  //  console.log(`>>>>>> ${JSON.stringify(loginBtn)} >>>>>>`)
  await loginBtn.click();
  await expect(page.getByTestId("btn-submit")).toBeVisible();

  // await page.getByRole("main").getByRole("link", { name: "Log in" }).click();
});

test("Should demo devices", async ({ page }) => {
  console.log(`>>> The list of devices: ${Object.keys(devices)}`);
});

test("page.on handles every dialog", async ({ page }) => {
  await page.goto("https://moventai-sdet-practice-app.vercel.app/playground");

  page.on("dialog", async (dialog) => {
    console.log(dialog.type(), "->", dialog.message());
    await dialog.accept();
  });

  await page.getByRole("button", { name: "Trigger Alert" }).click();
  await page.getByRole("button", { name: "Trigger Confirm" }).click();

  await expect(page.getByTestId("confirm-result")).not.toContainText("none yet");
  console.log(await page.getByTestId("confirm-result").textContent());
});

test("page.once handles only the first dialog", async ({ page }) => {
  await page.goto("https://moventai-sdet-practice-app.vercel.app/playground");

  page.once("dialog", async (dialog) => {
    console.log(dialog.type(), "->", dialog.message());
    await dialog.accept();
  });

  await page.getByRole("button", { name: "Trigger Alert" }).click(); // handled by once
  await page.getByRole("button", { name: "Trigger Confirm" }).click(); // no listener left

  console.log(await page.getByTestId("confirm-result").textContent());
});

test("Should demo parallel run", { tag: "@demo" }, async ({ page }) => {
  await page.goto("https://moventai-sdet-practice-app.vercel.app/");
});

test("Should demo parallel run 1", { tag: "@demo" }, async ({ page }) => {
  await page.goto("https://moventai-sdet-practice-app.vercel.app/");
});

test("Should demo constants data", async ({ page }) => {
  console.log(`>>> Constant data: ${JSON.stringify(constants.STATUSCODES)}`);
});

test.only("Should demo a click action", async ({ page }) => {
  //1. Go to the home page
  await page.goto("https://moventai-sdet-practice-app.vercel.app/");
   await expect(page.getByRole("heading")).toContainText("Welcome to the moventAI Practice App");
  // await page.getByRole("main").getByRole("link", { name: "Log-in" }).click();
  const ele = page.getByRole("main").getByRole("link", { name: "Log-in" })


   try {
      await expect(ele).toBeVisible({ timeout: 10_000 }); //
      await ele.click();
    } catch (error) {
      await log("error", `Failed to click element: ${ele.toString()}, Original error: ${error}`);
      throw error;
    }
});

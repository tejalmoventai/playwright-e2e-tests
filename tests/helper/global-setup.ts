import { expect, chromium, type FullConfig } from "@playwright/test";
import path from "node:path";
import fs from "fs";

export default async function globalSetup(config: FullConfig) {
  // Delete allure result
  console.log("[INFO]: Starting the global setup...");
  if (process.env.RUNNER?.toUpperCase() === "LOCAL") {
    const resultDir = path.resolve(process.cwd(), "allure-results");
    console.log(`>>>>> Result directory: ${resultDir}`);

    if (fs.existsSync(resultDir)) {
      fs.rmSync(resultDir, { recursive: true, force: true });
    }
  }
  console.log("[INFO]: Completed global setup...");

  const { baseURL, storageState } = config.projects[0].use;
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto(baseURL!, { timeout: 60_000 });

  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "Log in" })
    .click();
  await page.getByTestId("input-email").fill("abc123@gmail.com");
  await page.getByTestId("input-password").fill("Test@123");
  await page.getByTestId("btn-submit").click();
  await expect(page.getByRole("heading", { name: "Your account" })).toHaveText("Your account");
  await page.context().storageState({ path: storageState as string });
  await browser.close();
}

// export default globalSetup;

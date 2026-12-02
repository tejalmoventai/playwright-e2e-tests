import { test, expect } from "@playwright/test";

test("Verify to select multi Dropdwon options", async ({ page }) => {
  await page.goto("https://moventai-sdet-practice-app.vercel.app/");
  await page.getByTestId("nav-link-playground").click();

  // Select multiple dropdown options
  await page
    .getByTestId("select-multiselect")
    .selectOption(["Unit", "Integration", "Performance", "Accessibility"]);
    await page.waitForTimeout(5_000);

    //Upload File
    await page.getByTestId('input-file-upload').setInputFiles('data/testInput.json');
    await page.pause();
});

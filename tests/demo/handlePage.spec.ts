/**
 * Handle web Element
 * 1. Auto suggestion drop down option
 * 2.
 */

import { test, expect } from "@playwright/test";

test(
  "Click on redio button and check the checkbox",
  { annotation: { type: "Demo Annotation", description: " Demo" }, tag: "@smoke" },
  async ({ page }) => {
    await page.goto("https://moventai-sdet-practice-app.vercel.app/");
    await page.getByTestId("nav-link-playground").click();

    // Handle Auto suggetion
    //   const autosuggest = page.getByTestId("input-autosuggest");
    //   await autosuggest.pressSequentially("Regress");
    //   await page.getByText("Regression").click();
    //   await expect(autosuggest).toHaveValue("Regression");

    // Nevigation to new page / tab
    const [newPage] = await Promise.all([
      page.context().waitForEvent("page"),
      page.getByTestId("link-new-tab").click(),
    ]);

    await newPage.waitForLoadState();
  },
);

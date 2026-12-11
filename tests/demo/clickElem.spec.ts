import { test, expect } from "@playwright/test";
import 'dotenv/config';

test("Verify user click Element", async ({ page }) => {
  await page.goto("https://moventai-sdet-practice-app.vercel.app/");

  // Login to the MoveNtAI Home Page
  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "Log in" })
    .click();
  await page.getByTestId("input-email").fill(process.env.MOVE_USERNAME);
  await page.getByTestId("input-password").fill(process.env.MOVE_PASSWORD);
  await page.getByTestId("btn-submit").click();

  await expect(page.getByRole("heading")).toContainText("Your account");

  // Click Elemet
   await page.getByTestId('nav-link-shop').click();
   await page.getByTestId('nav-link-shop').click({force:true}); // not recommended it like last option, bcz it hidde the bug
   await page.getByTestId('nav-link-shop').click({delay:5000}); // click after 5 sec
   await page.getByTestId('nav-link-shop').press('Enter');
   await page.getByTestId('nav-link-shop').dblclick();
   await page.getByTestId('nav-link-shop').hover();
   await page.getByTestId('nav-link-shop').click({timeout: 10_000}); // it will wait for 10 sec to click
   
});

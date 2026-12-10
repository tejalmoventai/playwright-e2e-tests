import { test, expect } from "@playwright/test";

test("Demo Alert Dialog box", async ({ page },testinfo) => {
  await page.goto("https://moventai-sdet-practice-app.vercel.app/");
  await page.getByTestId("nav-link-playground").click();
  await expect(page.getByRole("heading", { name: "Component Playground" })).toBeVisible();

  // Manual screenshot attach to the test report( screenshot will take for line 6)
  let SCDialogBox = await page.screenshot({fullPage : true});
  await testinfo.attach('DialogBox', {
    body: SCDialogBox,
    contentType: 'image/png'
  })

  // Dialog Box handler
//   page.once('dialog', async dialog => {
//   await dialog.dismiss();
// });

  //await expect.soft(page.getByTestId("btn-trigge-alert")).toHaveText('Wr');
  await page.getByTestId("btn-trigger-alert").click();  // click on 'ok'
  await page.getByTestId("btn-trigger-confirm").click(); // click Trigger Confirm
  await page.getByTestId("btn-trigger-alert").click(); // click on 'ok
});

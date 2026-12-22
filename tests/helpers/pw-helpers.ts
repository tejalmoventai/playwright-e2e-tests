import { test, type Page, type Locator } from "@playwright/test";

/**
 * Take a screenshot of full page
 * @param page 
 * @param screenshotName 
 */
async function takeFullPageScreenshot(page: Page, screenshotName: string) {
  const screenshot = await page.screenshot({ fullPage: true });
  //attach it to the report
  await test.info().attach(screenshotName, {
    body: screenshot,
    contentType: "image/png",
  });
}

/**
 * Element screenshot
 * @param element 
 * @param screenshotName 
 */
async function takeElementScreenshot(element: Locator, screenshotName: string) {
  const screenshot = await element.screenshot();
  //attach it to the report
  await test.info().attach(screenshotName, {
    body: screenshot,
    contentType: "image/png",
  });
}

export default {takeFullPageScreenshot}

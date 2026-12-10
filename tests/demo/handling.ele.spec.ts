/**
 * Auto waiting
 * 1. Attached - element exists in the page's DOM or not
 * 2. Visible - hidden/display should not be 'none'
 * 3. Stable
 * 4. Enabled
 * 5. Receives events
 * 6. Editable - not readonly
 */

import { test, expect } from "@playwright/test";

/**
 * Elemet: Button, link
 */

test("Should demo parallel run", {tag: "@demo"}, async({page})=>{
  await page.goto("https://moventai-sdet-practice-app.vercel.app/");
})

test.describe("Verify login functionality", async () => {
  test.beforeEach("Navigate to login page", async ({ page }) => {
    //1. Navigate to app
    await page.goto("https://moventai-sdet-practice-app.vercel.app/");
    await expect(page.getByRole("heading")).toContainText("Welcome to the moventAI Practice App");
    await page.getByRole("main").getByRole("link", { name: "Log in" }).click();
    await expect(page.getByTestId("btn-submit")).toBeVisible();
  });

  test("Should login successfully", async ({ page }) => {
    //2. Fill the email and password
    // await page.getByTestId("input-email").fill("qa.demo@moventai.com");
    //    await page.getByTestId("input-email").clear();
    //     await page.getByTestId("input-email").fill("qa.demo@moventai.com");
    //await page.getByTestId("input-email").pressSequentially("qa.demo@moventai.com", { delay: 300 });
    await page.getByTestId("input-email").fill("qa.demo@moventai.com");
    await page.getByTestId("input-password").fill("Password1!");
    // await page.getByTestId("btn-submit").click();
    // await page.getByTestId("btn-submit").press("Enter");
    // await page.getByTestId("btn-submit").dblclick()
    // await page.getByTestId("btn-submit").click({button: "right"})
    //await page.getByRole('paragraph').getByRole('link', { name: 'Register' }).hover()
    // await page.getByTestId("btn-submit").click({timeout: 10_000});
    // await page.getByTestId("btn-submit").click({ delay: 5_000 });
    await page.getByTestId("btn-submit").click();

    //3. validate the login sucessful or not
    await expect(page).toHaveURL(/.*\/account/);
    await expect.soft(page.getByRole("heading", { name: "my" })).toBeVisible();
    await expect(page.getByTestId("btn-logout")).toBeVisible();
  });

  test("Should prevent login with wrong email or password", async ({ page }) => {
    //2. Fill the email and password
    await page.getByTestId("input-email").fill("qa");
    await page.getByTestId("input-password").fill("Password1!");
    await page.getByTestId("btn-submit").click();

    //3. validate the login unsucessful or not
    await expect(page.getByTestId("error-message")).toContainText("Invalid credentials");

    await page.getByRole("paragraph").getByRole("link", { name: "Register" }).click();
    await expect(page.getByRole("heading", { name: "Create your account" })).toBeVisible();
  });
});

test.describe(
  "Demo elements",
  { annotation: { type: "Story", description: "JIRA-1234: Make appointment feature" }, tag:"@smoke" },
  async () => {
    test(
      "Demo drop down elements",
      { annotation: { type: "Bug", description: "Defetc: 1234 - Does not work in firefox" }, tag:"@smoke1" },
      async ({ page, browserName }, testInfo) => {
        test.skip(browserName === 'firefox', 'Open bug ID:1234');
        await page.goto("https://katalon-demo-cura.herokuapp.com/");
        await page.getByRole("link", { name: "Make Appointment" }).click();
        await page.getByLabel("Username").fill("John Doe");
        await page.getByLabel("Password").fill("ThisIsNotAPassword");
        await page.getByRole("button", { name: "Login" }).click();

        /**
         * Add custom screenshot at test scope level
         * @todo add this as a helper function
         */
        let fullPageLoginScreenshot = await page.screenshot({ fullPage: true });
        await testInfo.attach("Login page", {
          body: fullPageLoginScreenshot,
          contentType: "image/png",
        });

        //await page.getByLabel("Facility").selectOption("Hongkong CURA Healthcare Center");
        await expect(page.getByLabel("Facility")).toHaveValue("Tokyo CURA Healthcare Center");
        await page.getByLabel("Facility").selectOption("Hongkong CURA Healthcare Center");
        // await page.waitForTimeout(3_000);
        await page.getByLabel("Facility").selectOption({ label: "Seoul CURA Healthcare Center" });
        // await page.waitForTimeout(3_000);
        await page.getByLabel("Facility").selectOption({ index: 0 });
        // await page.waitForTimeout(3_000);
        let dropDownOptionsEle1 = page.getByLabel("Facility").locator("option");
        await expect(dropDownOptionsEle1).toHaveCount(3);

        let dropDownOptionsEleText = (await dropDownOptionsEle1.allTextContents())
          .map((text) => text.trim())
          .filter((text) => text.length > 0);

        // let dropDownOptionsEle = await page.getByLabel("Facility").locator("option").all();
        // console.log(`>>>> List of options: ${dropDownOptionsEle}`);
        // let listOfOptions = [];
        let expectedListOfOptions = [
          "Tokyo CURA Healthcare Center",
          "Hongkong CURA Healthcare Center",
          "Seoul CURA Healthcare Center",
        ];

        // for (let ele of dropDownOptionsEle) {
        //   let eleText = await ele.textContent();
        //   console.log(`>>>> List of options in For loop: ${eleText}`);
        //   if (eleText) {
        //     listOfOptions.push(eleText.trim());
        //   }
        // }

        // console.log(`>>>> List of options at last outside for loop: ${listOfOptions}`);
        // console.log(`Actual : ${typeof listOfOptions}`)
        // console.log(`Expected: ${typeof expectedListOfOptions}`)
        expect(dropDownOptionsEleText).toEqual(expectedListOfOptions);

        /**
         * Assignment 1
         * 1. Login
         * 2. Navigate to Shop
         * 3. Get a list of product with it's price along with name
         * 4. Assert that all products have non-zero dollor value
         *
         * Assignment 2
         * 1. Radio button
         * 2. Checkboxes
         * 3. Multiselect dropdown
         * 4. File Upload
         *
         * Assignment 3
         * Install allure report and serve it after running
         *
         */

        //Checkbox
        // await page.getByRole("checkbox",{name:"Apply for hospital readmission"}).click()
        await page.getByRole("checkbox", { name: "Apply for hospital readmission" }).check();
        await page.getByRole("checkbox", { name: "Apply for hospital readmission" }).uncheck();

        //Radio buttons
        await expect(page.getByText("Medicare")).toBeChecked();
        await page.getByText("Medicaid").check();
        await expect(page.getByText("Medicare")).not.toBeChecked();

        // await page.getByTestId("select-multiselect").selectOption(["Unit", "E2E"]);

        // await page.getByTestId("input-file-upload").setInputFiles("data/example.txt");
        // await page
        //   .getByTestId("input-file-upload")
        //   .setInputFiles(["data/example.txt", "data/example copy.txt"]);

        await page.pause();
        await page.getByRole("textbox", { name: "Visit Date (Required)" }).click();
        await page.getByRole("textbox", { name: "Visit Date (Required)" }).fill("01/12/2026");

        await page.getByRole("textbox", { name: "Comment" }).fill("text comment");
        await page.getByRole("button", { name: "Book Appointment" }).click();
        await expect(page.locator("h2")).toContainText("Appointment Confirmation");
      },
    );

    test("Demo more elements", async ({ page }) => {
      await page.goto("https://moventai-sdet-practice-app.vercel.app/");
      await page.getByTestId("nav-link-playground").click();
      await expect(page).toHaveURL(/.*\/playground/);

      //Drag and Drop
      // await page.getByTestId("dnd-item-navigate").dragTo(page.getByTestId("dnd-item-fill-form"))

      await page.getByTestId("dnd-item-fill-form-move-up").click();
      // await page.pause()
    });

    test("Demo alert elements", async ({ page }) => {
      await page.goto("https://moventai-sdet-practice-app.vercel.app/");
      await page.getByTestId("nav-link-playground").click();
      await expect(page).toHaveURL(/.*\/playground/);

      page.on("dialog", (dialog) => {
        dialog.dismiss();
      });
      await page.getByTestId("btn-trigger-alert").click();
      await expect(page.getByTestId("alert-result")).toHaveText("Alert was dismissed.");
      await page.pause();
      await page.reload();
      await expect(page).toHaveURL(/.*\/playground/);
      await page.getByTestId("btn-trigger-alert").click();
      await expect(page.getByTestId("alert-result")).toHaveText("Alert was dismissed.");
    });

    test("Demo alert 2 elements", async ({ page }) => {
      await page.goto("https://moventai-sdet-practice-app.vercel.app/");
      await page.getByTestId("nav-link-playground").click();
      await expect(page).toHaveURL(/.*\/playground/);

      page.once("dialog", (dialog) => {
        dialog.dismiss();
      });
      await page.getByTestId("btn-trigger-confirm").click();
      await expect(page.getByTestId("confirm-result")).toHaveText("You clicked Cancel.");
      //await page.pause()
      await page.reload();
      await expect(page).toHaveURL(/.*\/playground/);
      page.once("dialog", (dialog) => {
        dialog.accept();
      });
      await page.getByTestId("btn-trigger-confirm").click();
      await expect(page.getByTestId("confirm-result")).toHaveText("You clicked OK.");
    });

    test("Demo frame elements", async ({ page }) => {
      await page.goto("https://moventai-sdet-practice-app.vercel.app/");
      await page.getByTestId("nav-link-playground").click();
      await expect(page).toHaveURL(/.*\/playground/);

      const frame = page.frameLocator(`[data-testid="iframe-embedded-form"]`);
      await frame.locator(`[data-testid="iframe-input-name"]`).fill("Dhanraj");
      await frame.getByTestId("iframe-input-message").fill("Test");
      await frame.getByTestId("iframe-btn-submit").click();
      await expect(frame.getByTestId("iframe-submitted-message")).toHaveText("Submitted!");

      /**
       * Interact with Shadow Dom rating widget
       */

      /**
       * Interact with Autosuggest - QA glossary search
       */
    });

    test("Demo multi window/tab elements", async ({ page }) => {
      await page.goto("https://moventai-sdet-practice-app.vercel.app/");
      await page.getByTestId("nav-link-playground").click();
      await expect(page).toHaveURL(/.*\/playground/);

      const [newPage] = await Promise.all([
        page.context().waitForEvent("page"),
        page.getByTestId("link-new-tab").click(),
      ]);

      await newPage.waitForLoadState();

      console.log(`Original page URL: ${page.url()}`);
      console.log(`New page URL: ${newPage.url()}`);
    });

    test("Demo config file", async ({ page, browserName, request }, testInfo) => {
      // console.log(`>>> Config at run-time: ${JSON.stringify(testInfo.config)}`);
      console.log(`>> The test runs on ${browserName}`);
      //request.
    });
  },
);

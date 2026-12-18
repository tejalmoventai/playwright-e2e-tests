import { type FullConfig } from "@playwright/test";
import { exec } from "child_process";

export default async function globalTeardown(config: FullConfig) {
  // After execute the test open - Allure Report
  console.log("[INFO]: teardown - Allure Report opened...");
  if (process.env.RUNNER?.toUpperCase() === "LOCAL") {
    exec("allure serve", (error, stdout, stderr) => {
      if (error) {
        console.log(`ERROR: starting allure server: ${error.message}`);
      }
    });
  }
  // console.log("[INFO]: Completed global teardown...");
}

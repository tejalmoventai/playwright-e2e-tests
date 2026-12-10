import { type FullConfig } from "@playwright/test";
import { spawn } from "child_process";

export default async function globalTeardown(config: FullConfig) {
  console.log(`[INFO]: Starting the globalTeardown...`);
  // Delete allure results
  if (process.env.RUNNER?.toUpperCase() === "LOCAL") {
    //   console.log(`[INFO]: Local run detected, starting Allure server...`);
    //   const child = spawn("npx", ["allure", "serve", "allure-results"], {
    //     stdio: "inherit",
    //     shell: true,
    //     detached: true,
    //   });
    //   child.on("error", (error) => {
    //     console.log(`Error: Starting Allure server: ${error.message}`);
    //   });
    //   child.unref();
    // }
    // console.log(`[INFO]: Completed the global teardown...`);

    // All other one-off tasks go here...
  }
}

//export default globalTeardown;

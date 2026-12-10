import { expect, chromium, type FullConfig } from "@playwright/test";
import path from "node:path";
import fs from "fs";
import { exec } from "node:child_process";
import { error } from "node:console";
import { stderr, stdout } from "node:process";

export default async function globalTeardown(config: FullConfig) {
  // Delete allure result
  console.log("[INFO]: Starting the global-teardown...");
  if (process.env.RUNNER?.toUpperCase() === "LOCAL") {
    exec("allure serve", (error, stdout, stderr) => {
      if (error) {
        console.log(`ERROR: starting allure server: ${error.message}`);
      }
    });
  }
  console.log("[INFO]: Completed global teardown...");
}

import { defineConfig, devices } from "@playwright/test";
import { baseConfig } from "../playwright.config.ts";
import { EnvConfig } from "../tests/helper/config.fixture";
import path from "path";

console.log("-----Loading test env config-----");

export default defineConfig<EnvConfig>({
  ...baseConfig, // load all existring test direc, retries, reporters, timeout, and Chromium project.
  testDir: path.resolve(process.cwd(), "./tests"),

  //globalSetup: require.resolve("../tests/helper/global-setup.ts"),
  //globalTeardown: require.resolve("../tests/helper/global-teardown"),

  use: {
    ...baseConfig.use, // load existing use object
    envName: "test",
    baseURL: "https://moventai-sdet-practice-app.vercel.app/",
    storageState: "state.json",
    
    dbConfig: {
      server: "",
      dbName: "",
      connectionStr: "",
    },
  },
});

import { defineConfig, devices } from "@playwright/test";
import { baseConfig } from "../playwright.config";
import { EnvConfig } from "../tests/helpers/config-fixtures";
import path from "path"

console.log('-----Loading test env config-----')

export default defineConfig<EnvConfig>({
  ...baseConfig, //load all existing config values...
  testDir: path.resolve(process.cwd(), "./tests"),

  use: {
    ...baseConfig.use, //load the existing use object
    envName: "test",
    baseURL: "https://moventai-sdet-practice-app.vercel.app",
    apiURL: "https://reqres.in/api",
    dbConfig: {
      server: "",
      dbName: "",
      connectionStr: "",
    },
  },
});

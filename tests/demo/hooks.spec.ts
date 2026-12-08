import { test } from "@playwright/test";

/**
 * beforeAll : Declares a beforeAll hook that is executed once per worker process before all tests.resources set up in beforeAll.
 * beforeEach: Declares a beforeEach hook that is executed before each test.
 * afterEach : Declares an afterEach hook that is executed after each test.
 * afterAll: Declares an afterAll hook that is executed once per worker after all tests.  teardown
 */

test("demo", async () => {
  console.log("This is a testcase...");
});
test.afterAll("Teardown", async () => {
  console.log("This is after all Hook...");
  console.log(
    "\nSequence of Hooks is: Before All > Before Each > TestCase > After Each > After All.",
  );
});

test.beforeAll("Start", async () => {
  console.log("This is before all Hook...");
});

test.afterEach("Status check", async () => {
  console.log("This is a After Each Hook...");
});

test.beforeEach("Status check", async () => {
  console.log("This is a Before Each Hook...");
});

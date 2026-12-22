import { test, expect, request } from "@playwright/test";
import { log } from "../helpers/logger";
import TestData from "../../data/test-data";
import constants from "../../data/constants.json"

test.describe("Rest API Demo", () => {
  let envConfig: any = null;
  test.beforeEach("Navigate to login page", async ({}, testInfo) => {
    envConfig = testInfo.project.use as any;
  });

  test("Should get list of users", async ({ request }) => {
    //Make a GET call
    await log("info", `Making a GET call using ${envConfig.apiURL}`);
    const res = await request.get(`${envConfig.apiURL}${constants.REQ_RES_ENDPOINTS.GET_USERS_LIST}`, {
      headers: {
        "x-api-key": process.env.RES_REQ_API_KEY!,
      },
    });

    // Assert Status code
    expect(res.status()).toBe(200);
    await log("info", `The GET call is successful with ${res.status()}`);

    // Get list of users
    const userData = await res.json();
    log("info", `List of users: ${JSON.stringify(userData)}`);

    //Write data into the file

    //Verify the schema of response
  });

  test("Should create a user", async ({ request }) => {
    //Make a POST call
    await log("info", `Making a POST call using ${envConfig.apiURL}`);

    let payload = TestData.apiUserCreation()[0]

    const res = await request.post(`${envConfig.apiURL}${constants.REQ_RES_ENDPOINTS.POST_USER}`, {
      headers: {
        "x-api-key": process.env.RES_REQ_API_KEY!,
        "Content-Type": "application/json",
      },
      data: payload,
    });

    // Assert Status code
    expect(res.status()).toBe(201);
    await log("info", `The POST call is successful with ${res.status()}`);

    // Get list of users
    const restData = await res.json();
    log("info", `Response data from post call: ${JSON.stringify(restData)}`);

    //Verify the schema of response
  });
});

test.describe("API tests", () => {
  let envConfig: any = null;
  test.beforeEach("Get env config", async ({}, testInfo) => {
    envConfig = testInfo.project.use as any;
  });

  test.only("Should create a user", async ({ request }) => {
    //Make a POST call
    // await log("info", `Making a POST call using ${envConfig.baseURL}`);

    // let payload = TestData.apiUserCreation()[1]

    // const res = await request.post(`${envConfig.baseURL}${constants.MOVENTAPP_ENDPOINTS.POST_USER}`, {
    //   headers: {
    //     "Content-Type": "application/json",
    //   },
    //   data: payload,
    // });

    // // Assert Status code
    // expect(res.status()).toBe(201);
    // await log("info", `The POST call is successful with ${res.status()}`);

    // // Get list of users
    // const restData = await res.json();
    // log("info", `Response data from post call: ${JSON.stringify(restData)}`);

    let str = "demo"
    let reverseStr = ""
    for(let i = str.length-1; i>=0; i--){
      reverseStr = reverseStr + str[i]
    }
    console.log(`Reverse string is: ${reverseStr}`);

  });
});


/**
 * Create user using API
 * Login with the same user using API
 * and Place the order and verify
 */
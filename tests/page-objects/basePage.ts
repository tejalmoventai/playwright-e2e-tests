import { expect, type Locator, type Page } from "@playwright/test";
import { log } from '../helper/logger';

export default class BasePage{
    readonly page:Page;

    constructor(page:Page){
        this.page = page
    }

    // Navigation to a page
    async navigateTo(url:string){
        await log("info", `Navigation to the URL: ${url}`);
        await this.page.goto(url);
    }

    //click action
    async click(ele:Locator){
        try{
            await expect(ele).toBeVisible({timeout: 10_000})
            await ele.click();
        } catch(error){
            await log("error", `Failed to click element: ${ele.toString()}, Original error: ${error}`);
            throw error; // it stop the execution, bcz of occured error
        }
    }

    // Fill action
    async typeinto(ele:Locator, text:string){
         try{
            await expect(ele).toBeVisible({timeout: 10_000})
            await ele.fill(text);
        } catch(error){
            await log("error", `Failed to Fill text: ${ele.toString()}, Original error: ${error}`);
            throw error; // it stop the execution, bcz of occured error
        }
    }
}

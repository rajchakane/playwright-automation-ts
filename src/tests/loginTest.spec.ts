
import {test, expect}  from "@playwright/test"
import LoginPage from "../pages/loginPage"

import logger from "../utils/loggerUtil";
import { Logger } from "winston";

import * as loginData from '../data/loginData.json';
import { assert } from "node:console";

test("Login Success", async ({ page }) => {
    const loginPage =   new LoginPage(page);

    const data = loginData.invalidEmail;//loginSuccess;

    // logger.info("========= loginSuccess Test Start");
    await loginPage.navigateToLoginPage();
    await loginPage.fillUserName(data.email);
    await loginPage.fillPassword(data.password);

    const homePage = await loginPage.clickDoneButton();
    console.log(homePage);
    if(homePage !== null) {
        await homePage.expectedDashboardbuttonVisible();
    } else {
        expect(homePage).not.toBeNull();
    }
    logger.info("========= loginSuccess Test End=========");
    
});
test.skip("incorrect password", async ({ page }) => {
    const loginPage =   new LoginPage(page);
    const data = loginData.incorrectPassword;

    // logger.info("========= incorrectPassword Login Test Start");
    await loginPage.navigateToLoginPage();
    await loginPage.fillUserName(data.email);
    await loginPage.fillPassword(data.password);
    await loginPage.clickDoneButton();

    const errorMsg = await loginPage.getErrorMessageText();

    // Assert the text (this will automatically wait up to 5 seconds)
    await expect(errorMsg).toHaveText(data.expectedError);
    logger.info("========= incorrectPassword Login Test End =========");
    
});

test.skip("Invalid Email", async ({ page }) => {
    const loginPage =   new LoginPage(page);
    const data = loginData.invalidEmail;

    // logger.info("========= invalidEmail Login Test Start");
    await loginPage.navigateToLoginPage();
    await loginPage.fillUserName(data.email);
    await loginPage.fillPassword(data.password);
    await loginPage.clickDoneButton();

    const errorMsg = await loginPage.getErrorMessageText();

    // Assert the text (this will automatically wait up to 5 seconds)
    await expect(errorMsg).toHaveText(data.expectedError);
    logger.info("========= invalidEmail Login Test End");
    
});

test.skip("Captcha display on multiple failed logins", async ({ page }) => {
    const loginPage = new LoginPage(page);
    const data = loginData.incorrectPassword;
    const ATTEMPT_COUNT = 4;

    await loginPage.navigateToLoginPage();

    // Loop through specified failed login attempts
    for (let i = 0; i < ATTEMPT_COUNT; i++) {
        await loginPage.fillUserName(data.email);
        await loginPage.fillPassword(data.password);
        await loginPage.clickDoneButton();
        
        // 1. Assert error message (assuming getErrorMessageText returns a string)
        if(4 <= 3){
            const errorMsgText = await loginPage.getErrorMessageText();
            expect(errorMsgText).toBe(data.expectedError);
        }
    }

    // 2. Assert that the hCaptcha frame is visible on screen
    const captchaPresent = page.locator('iframe[title="Widget containing checkbox for hCaptcha security challenge"]').contentFrame().getByText('I am human', { exact: true });


    await expect(captchaPresent).toBeVisible({ timeout: 5000 });
});

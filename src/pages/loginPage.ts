import { Page } from "@playwright/test";

import HomePage from "./homePage";
import logger from "../utils/loggerUtil";

export default class LoginPage {

    private readonly usernameInputSelector = 'input[name="email"]';
    private readonly passwordInputSelector = 'input[name="pass"]';
    private readonly loginButtanSelector = 'text=Done';
    private readonly signInErrorMsg = '#signInErrorMsg';
    // private readonly loginButtanSelector = 'text=Done';
    // https://www.qrcodechimp.com/user/signin

    constructor(private page: Page) {
    }

    async navigateToLoginPage() {
        await this.page.goto(("/user/signin"));
        logger.info("Navigated to Sign in page");
    }

    async fillUserName(username: string) {
        await this.page.locator(this.usernameInputSelector).fill(username);
        logger.info("User name Filled");
    }

    async fillPassword(password: string) {
        await this.page.locator(this.passwordInputSelector).fill(password);
        logger.info("Password Filled");
    }
    async clickDoneButton() {
        await this.page.pause();
        // 1. Wait for loading overlay to disappear
        await this.page.locator('.blockUI.blockOverlay').waitFor({ state: 'detached', timeout: 3000 }).catch(() => {});

        // 2. Check if CAPTCHA iframe is visible
        const isCaptchaVisible = await this.isCaptchaPresent();

        if (isCaptchaVisible) {
            logger.info('CAPTCHA displayed. Skipping click.');
            return null;
        }

        // 3. Check if button is enabled before clicking
        const loginButton = this.page.locator(this.loginButtanSelector);
        const isEnabled = await loginButton.isEnabled({ timeout: 1000 }).catch(() => false);

        if (isEnabled) {
            await loginButton.click();
            logger.info('Done Button Clicked');
            return new HomePage(this.page);
        }

        logger.info('Done Button is disabled. Skipping click.');
        return null;
    }

    async getErrorMessageText(){
        return this.page.locator(this.signInErrorMsg);
    }
 
    async isCaptchaPresent() {
    const selectors = [
        'iframe[src*="recaptcha"]',
        'iframe[src*="turnstile"]',
        'iframe[src*="hcaptcha"]',
        '.g-recaptcha',
        '.cf-turnstile'
    ];
    
    for (const selector of selectors) {
        if (await this.page.locator(selector).count() > 0) {
            return true;
        }
    }
    return false;
}
    
}
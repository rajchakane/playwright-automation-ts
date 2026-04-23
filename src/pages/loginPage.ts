import { Page } from "@playwright/test";

import HomePage from "./homePage";

export default class LoginPage {

    private readonly usernameInputSelector = 'input[name="email"]';
    private readonly passwordInputSelector = 'input[name="pass"]';
    private readonly loginButtanSelector = 'text=Done';
    // private readonly loginButtanSelector = 'text=Done';
    // https://www.qrcodechimp.com/user/signin

    constructor(private page: Page) {
    }

    async navigateToLoginPage() {
        await this.page.goto(("/user/signin"));
    }

    async fillUserName(username: string) {
        await this.page.locator(this.usernameInputSelector).fill(username);
    }

    async fillPassword(password: string) {
        await this.page.locator(this.passwordInputSelector).fill(password);
    }
    async clickLoginButton() {
    }

    async clickDoneButton() {
        await this.page
            .locator(this.loginButtanSelector)
            .click()
            .catch((error) => {
                console.log("Errorrrrrrrrrrrrrr on clicking Login ${error}");
                throw error;
            });
        
        const homePage = new HomePage(this.page);
        return homePage;


    }
}
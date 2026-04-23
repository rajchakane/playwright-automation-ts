
import {test} from "@playwright/test"
import LoginPage from "../pages/loginPage"

test ("test", async ({ page }) => {
    const loginPage =   new LoginPage(page);

    await loginPage.navigateToLoginPage();
    await loginPage.fillUserName("raj+p14nov@tezminds.com");
    await loginPage.fillPassword("hello123!Q");

    const homePage = await loginPage.clickDoneButton();
    await homePage.expectedDashboardbuttonVisible();
    
}
);
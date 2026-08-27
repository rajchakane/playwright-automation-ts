import { Page, Expect, expect } from "@playwright/test";    
import logger from "../utils/loggerUtil";

export default class HomePage {
    // private readonly dashboardButtonSelector = 'text=Done';
    private readonly dashboardButtonSelector = "Dashboard";

    constructor(private page: Page) {

    }

    async expectedDashboardbuttonVisible() {
        // await expect(this.page.getByText(this.dashboardButtonSelector)).toBeVisible({timeout: 15000});
        await expect(this.page.getByRole('link', { name: this.dashboardButtonSelector, exact: true })).toBeVisible({ timeout: 15000 }).catch((error)=>
            {
                logger.error(`Error in Login: ${error}`);
                throw error;
            }).then(()=>logger.info('Successfully Login ..!')
            );
    }
}
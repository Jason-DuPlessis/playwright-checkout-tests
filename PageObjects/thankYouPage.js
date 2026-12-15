const { expect } = require('@playwright/test');


class ThankYouPage {


    constructor(page) {
        this.page = page
        this.thankYouPage = page.getByText(' Thankyou for the order. ');
        this.orderNumbers = page.locator('label.ng-star-inserted');
        this.goToOrders = page.getByText('Orders History Page');
        this.signOutBTN = page.getByRole('button', { name: " Sign Out " });
        this.signedOut = page.getByText("Logout Successfully");

    }


    async thankyouScreen() {

        await expect(this.thankYouPage).toBeVisible();
        const orderNumbers = await this.orderNumbers.allTextContents();
        const cleanOrderNumbers = orderNumbers
        .map(order => order.replace(/\|/g, '').trim())
        .filter(order => order !== '');
        await this.goToOrders.click();
        return cleanOrderNumbers;

    }

    async endOfTest() {

        await this.signOutBTN.click();
        await expect(this.signedOut).toBeVisible();

    }

}
module.exports = { ThankYouPage }; 
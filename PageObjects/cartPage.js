const { expect } = require('@playwright/test');

class CartPage {


    constructor(page) {

        this.page = page
        this.continueShop = page.getByRole('button', { name: 'Continue Shopping' });
        this.pageLoad = page.locator('.card');
        this.checkOut = page.getByRole('button', { name: "Checkout" });

    }

    async returnToShop() {

        await this.continueShop.click();
        await this.pageLoad.first().waitFor();
    }

    async checkOutBTN() {

        await this.checkOut.click();
    }

    async productIsInCart(productName) {
    await expect(this.page.getByText(productName)).toBeVisible();
}
}
module.exports = { CartPage }; 
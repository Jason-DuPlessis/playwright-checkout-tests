const { expect } = require('@playwright/test');

class OrdersPage {


    constructor(page) {
        this.page = page

        this.returnToShoBTN = page.getByRole('button', { name: 'Go Back to Shop' });
        this.rows = page.locator('tbody tr');
        this.noOrders = page.getByText('You have No Orders to show at');
        this.orderIds = page.locator('tbody th');

    }

    async backToShop() {
        await this.returnToShoBTN.click();

    }


    async getRowCount() {
        return await this.rows.count();
    }

    async deleteAllOrders() {

        await expect(this.rows.last().or(this.noOrders)).toBeVisible();
        const rowCount = await this.rows.count();

        for (let i = rowCount - 1; i >= 0; i--) {

            await this.rows
                .nth(i)
                .getByRole('button', { name: 'Delete' })
                .click();

            await expect(this.rows).toHaveCount(i);
        }
        await expect(this.noOrders).toBeVisible();
        console.log('User has no orders');

    }

    async ordersFoundInHistory(cleanOrderNumbers) {

        await expect(this.rows.last()).toBeVisible();
        const allOrderNumbers = (await this.orderIds.allTextContents()).map(id => id.trim());

        for (const id of cleanOrderNumbers) {
            expect(allOrderNumbers).toContain(id);
            console.log('Match found', id);
        }

    }

}
module.exports = { OrdersPage };
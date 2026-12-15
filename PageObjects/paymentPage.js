const { expect } = require('@playwright/test');

class PaymentPage {

    constructor(page) {

        this.page = page
        this.paymentScreen = page.getByText(' Payment Method ');
        this.placeOrderBTN = page.getByText("Place Order");
        this.errorText = page.getByText('Please Enter Full Shipping Information');
        this.creditCard = page.getByRole('textbox').nth(0);
        this.expireDate1 = page.getByRole('combobox').nth(0);
        this.expireDate2 = page.getByRole('combobox').nth(1);
        this.cvv = page.getByRole('textbox').nth(1);
        this.nameOnPlastic = page.getByRole('textbox').nth(2);
        this.couponPromo = page.getByRole('textbox').nth(3);
        this.couponBTN = page.getByRole('button', { name: 'Apply Coupon' });
        this.couponToaster = page.getByText('* Coupon Applied');
        this.confirmUserEmail = page.getByRole('textbox').nth(4);
        this.country = page.getByRole('textbox', { name: "Select Country" });
        this.options = page.locator('.ta-results button');
        this.orderSuccess = page.getByText('Order Placed Successfully');
    }

    async paymentAction() {

        await expect(this.paymentScreen).toBeVisible();

    }

    async noCountrySelected() {

        await this.placeOrderBTN.click();
        await expect(this.errorText).toBeVisible();
    }

    async populateAllFields(cardNumber, cvv, nameOnCard, coupon, userName) {

        await this.creditCard.fill(cardNumber);
        await this.expireDate1.selectOption({ label: "06" });
        await this.expireDate2.selectOption({ label: "15" });
        await this.cvv.fill(cvv);
        await this.nameOnPlastic.fill(nameOnCard);
        await this.couponPromo.fill(coupon);
        await expect(this.confirmUserEmail).toHaveValue(userName);

    }

    async couponValidation() {

        await this.couponBTN.click();
        await expect(this.couponToaster).toBeVisible();

    }

    async selectCountry() {


        await this.country.pressSequentially("SOU");
        await this.options.last().waitFor();
        const count = await this.options.count();


        let selectedCountry;

        for (let i = 0; i < count; i++) {
            const text = await this.options.nth(i).textContent();

            if (text.trim() === "South Africa") {

                selectedCountry = text.trim();

                await this.options.nth(i).click();
                break;
            }
        }

        expect(selectedCountry).toBe('South Africa');
    }

    async orderPlaced(){

    await this.placeOrderBTN.click(); 
    await expect(this.orderSuccess).toBeVisible(); 


    }

}
module.exports = { PaymentPage };




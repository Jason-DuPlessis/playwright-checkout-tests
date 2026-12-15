const { expect } = require('@playwright/test');

class LoginPage {


    constructor(page) {
        this.page = page
        this.validUser = page.getByPlaceholder('email@example.com');
        this.validPassword = page.getByPlaceholder('enter your passsword');
        this.loginBTN = page.getByRole('button', { name: "login" });
        this.loginText = page.getByText('login successfully');
    }

    async webPage() {

        await this.page.goto('https://rahulshettyacademy.com/client/#/auth/login');

    }

    async validLogin(userName, passWord) {

        await this.validUser.fill(userName);
        await this.validPassword.fill(passWord);
        await this.loginBTN.click();
        await expect(this.loginText).toBeVisible();

    }

}
module.exports = { LoginPage }; 
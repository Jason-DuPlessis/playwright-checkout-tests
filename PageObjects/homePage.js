const { expect } = require('@playwright/test');

class HomePage {


    constructor(page) {
        this.page = page
        this.clickOnOrdersBtn = page.getByRole('button', { name: '   ORDERS' }); 
        this.cards = page.locator('.card');
        this.itemAdded = page.getByText('Product Added To Cart');
        this.cartBTN = page.locator("[routerlink*='cart']");

    }


async addIphoneToCart() {

    await this.cards.first().waitFor();
    
    const iphone = this.cards.filter({
        has: this.page.getByText('iphone 13 pro')});

    await iphone.getByRole('button', { name: 'Add To Cart' }).click();

    
}

async addAdidasToCart() {

    const adidas = this.cards.filter({
        has: this.page.getByText('ADIDAS ORIGINAL')});

    await adidas.getByRole('button', { name: 'Add To Cart' }).click();
}

async clickToOpenCart(){

    await this.cartBTN.click(); 
}


async itemIsInCart(){

    await expect(this.itemAdded).toBeVisible(); 
}

async pressOrdersBTN(){

    await this.clickOnOrdersBtn.click(); 

}
}
module.exports = {HomePage};


const testData = require('../testData/testData.json'); 
const {test} = require('@playwright/test');
const {LoginPage} = require ('../PageObjects/loginPage');
const {HomePage} = require ('../PageObjects/homePage');
const {OrdersPage} = require ('../PageObjects/ordersPage');
const {CartPage} = require ('../PageObjects/cartPage');
const {PaymentPage} = require ('../PageObjects/paymentPage');
const {ThankYouPage} = require ('../PageObjects/thankYouPage');


//testData.user.forEach((user) => {
  const user = testData.user[0];

test(`purchase items and complete checkout, ${user.userName}`, async ({ page }) => {

const loginPage = new LoginPage(page); 
const homePage = new HomePage(page);
const ordersPage = new OrdersPage(page);
const cartPage = new CartPage(page); 
const paymentPage = new PaymentPage(page); 
const thankyouPage = new ThankYouPage(page);

await loginPage.webPage(); 
await loginPage.validLogin(user.userName, user.passWord); 

await homePage.pressOrdersBTN(); 
await ordersPage.deleteAllOrders(); 
await ordersPage.backToShop(); 

await homePage.addIphoneToCart(); 
await homePage.itemIsInCart(); 
await homePage.addAdidasToCart();
await homePage.itemIsInCart(); 
await homePage.clickToOpenCart(); 
await cartPage.productIsInCart('iphone 13 pro');
await cartPage.productIsInCart('ADIDAS ORIGINAL');
await cartPage.checkOutBTN(); 

await paymentPage.paymentAction(); 
await paymentPage.noCountrySelected(); 

await paymentPage.populateAllFields(user.cardNumber,user.cvv,user.nameOnCard,user.coupon,user.userName); 
await paymentPage.couponValidation(); 

await paymentPage.selectCountry(); 

await paymentPage.orderPlaced(); 
const cleanOrderNumbers = await thankyouPage.thankyouScreen();
await ordersPage.ordersFoundInHistory(cleanOrderNumbers); 
await thankyouPage.endOfTest(); 


});



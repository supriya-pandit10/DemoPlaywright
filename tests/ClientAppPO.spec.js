const { test, expect } = require('@playwright/test');
const {customtest} = require('../utils/test-base');

const { POManager } = require('../pageobjects/POManager');
//Json->string->is object
const dataSet = JSON.parse(JSON.stringify(require("../utils/PlaceorderTestData.json")));

for(const data of dataSet) 
    {
    test(`Client Login Page for ${data.productName}`, async ({ page }) => {
        const poManager = new POManager(page);
        // const username = "supriya.pandit019@gmail.com";
        // const password = "Pramod@01";
        // const productName = "ZARA COAT 3";
        const products = page.locator('.card-body');
        //await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
        const loginPage = poManager.getLoginPage();
        await loginPage.goTo();
        await loginPage.validLogin(data.username, data.password);
        const dashboardPage = poManager.getDashboardPage();
        await dashboardPage.searchProductAddCart(data.productName);
        await dashboardPage.navigateToCart();


        const dropdownMonth = page.locator("select.input.ddl").first();
        const dropdownDate = page.locator("select.input.ddl").last();
        const cvvCode = page.locator("input[class='input txt']").first();
        const nameOnCard = page.locator("input[class='input txt']").last();
        const coupon = page.locator("input[name='coupon']");
        const couponButton = page.locator("button[type='submit']");
        const country = page.locator("input[placeholder*='Country']");
        const placeOrder = page.locator(".btnn.action__submit.ng-star-inserted");

        await page.locator("div li").first().waitFor();
        const bool = await page.locator("h3:has-text('"+data.productName+"')").isVisible();
        expect(bool).toBeTruthy();
        await page.locator("text=Checkout").click();
        await dropdownMonth.selectOption("11");
        await dropdownDate.selectOption("26");
        await cvvCode.fill("244");
        await nameOnCard.fill("Priya Pawar");
        await coupon.fill("rahulshettyacademy");

        await country.pressSequentially("ind", { delay: 100 });
        const countryDropdown = page.locator(".ta-results");
        await countryDropdown.waitFor();
        const optionCount = await countryDropdown.locator("button").count();
        console.log(optionCount);
        for (let i = 0; i < optionCount; ++i) {
            const text = await countryDropdown.locator("button").nth(i).textContent();
            if (text === " India") {
                await countryDropdown.locator("button").nth(i).click();
                break;
            }
        }

        await expect(page.locator(".user__name [type='text']").first()).toHaveText(data.username);
        await placeOrder.click();

        await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
        const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").first().textContent();
        console.log(orderId);
        await page.locator("button[routerlink*='myorders']").click();
        await page.locator("tbody").waitFor();
        const rows = page.locator("tbody tr");
        for (let i = 0; i < await rows.count(); ++i) {
            const rowOrderId = await rows.nth(i).locator("th").textContent();
            if (orderId.includes(rowOrderId)) {
                await rows.nth(i).locator("button").first().click();
                break;
            }
        }

        const orderIdDetails = await page.locator(".col-text").textContent();
        expect(orderId.includes(orderIdDetails)).toBeTruthy();


    });
    
}

customtest(`Client page Login`, async ({ page, testDataForOrder }) => {
        const poManager = new POManager(page);
        // const username = "supriya.pandit019@gmail.com";
        // const password = "Pramod@01";
        // const productName = "ZARA COAT 3";
        const products = page.locator('.card-body');
        //await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
        const loginPage = poManager.getLoginPage();
        await loginPage.goTo();
        await loginPage.validLogin(testDataForOrder.username, testDataForOrder.password);
        const dashboardPage = poManager.getDashboardPage();
        await dashboardPage.searchProductAddCart(testDataForOrder.productName);
        await dashboardPage.navigateToCart();


        const dropdownMonth = page.locator("select.input.ddl").first();
        const dropdownDate = page.locator("select.input.ddl").last();
        const cvvCode = page.locator("input[class='input txt']").first();
        const nameOnCard = page.locator("input[class='input txt']").last();
        const coupon = page.locator("input[name='coupon']");
        const couponButton = page.locator("button[type='submit']");
        const country = page.locator("input[placeholder*='Country']");
        const placeOrder = page.locator(".btnn.action__submit.ng-star-inserted");

        await page.locator("div li").first().waitFor();
        const bool = await page.locator("h3:has-text('"+testDataForOrder.productName+"')").isVisible();
        expect(bool).toBeTruthy();
        await page.locator("text=Checkout").click();
    });
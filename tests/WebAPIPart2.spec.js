const {test, expect} = require('@playwright/test');

let webContext;

test.beforeAll( async ({browser}) =>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client/");
    await page.locator("#userEmail").fill("supriya.pandit019@gmail.com");
    await page.locator("#userPassword").fill("Pramod@01");
    await page.locator("#login").click();
    await page.waitForLoadState('networkidle');
    await context.storageState({path: 'state.json'});
    webContext = await browser.newContext({storageState:'state.json'});

});

test("Client Login Page", async () =>
{
    const productName = "ZARA COAT 3";
    const page = await webContext.newPage();
    await page.goto("https://rahulshettyacademy.com/client/");
    const products = page.locator('.card-body');
    

    const dropdownMonth = page.locator("select.input.ddl").first();
    const dropdownDate = page.locator("select.input.ddl").last();
    const cvvCode = page.locator("input[class='input txt']").first();
    const nameOnCard = page.locator("input[class='input txt']").last();
    const coupon = page.locator("input[name='coupon']");
    const couponButton = page.locator("button[type='submit']");
    const country = page.locator("input[placeholder*='Country']");
    const placeOrder = page.locator(".btnn.action__submit.ng-star-inserted");
    const email = "supriya.pandit019@gmail.com";
    
    await page.locator(".card-body b").first().waitFor();
    const titles = await page.locator('.card-body b').allTextContents();
    console.log(titles);
    const count = await products.count();
    console.log(count);
    for(let i=0; i < count; i++)
    {
        if(await products.nth(i).locator("b").textContent() == productName)
        {
            await products.nth(i).locator("text =Add To Cart").click();
            break;
        }
    }
    await page.locator("[routerlink*='cart']").click();
    await page.locator("div li").first().waitFor();
    const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    expect(bool).toBeTruthy();
    await page.locator("text=Checkout").click();
    await dropdownMonth.selectOption("11");
    await dropdownDate.selectOption("26");
    await cvvCode.fill("244");
    await nameOnCard.fill("Priya Pawar");
    await coupon.fill("rahulshettyacademy");
 
    await country.pressSequentially("ind",{delay:100});
    const countryDropdown = page.locator(".ta-results");
    await countryDropdown.waitFor();
    const optionCount = await countryDropdown.locator("button").count();
    console.log(optionCount);
    for(let i=0; i< optionCount; ++i)
    {
        const text = await countryDropdown.locator("button").nth(i).textContent();
        if(text === " India")
        {
            await countryDropdown.locator("button").nth(i).click();
            break;
        }
    }

    await expect (page.locator(".user__name [type='text']").first()).toHaveText(email);
    await placeOrder.click();

    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").first().textContent();
    console.log(orderId);
    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    const rows = page.locator("tbody tr");
    for(let i=0; i< await rows.count(); ++i)
    {
        const rowOrderId = await rows.nth(i).locator("th").textContent();
        if(orderId.includes(rowOrderId))
        {
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }

    const orderIdDetails =  await page.locator(".col-text").textContent();
    expect(orderId.includes(orderIdDetails)).toBeTruthy();

});

test("@API test Case 2", async ()=> 
{
    const productName = "ZARA COAT 3";
    const page = await webContext.newPage();
    await page.goto("https://rahulshettyacademy.com/client/");
    const products = page.locator('.card-body');    
    await page.locator(".card-body b").first().waitFor();
    const titles = await page.locator('.card-body b').allTextContents();
    console.log(titles);
});
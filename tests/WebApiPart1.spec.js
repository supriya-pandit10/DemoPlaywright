const {test, expect, request} = require('@playwright/test');
const {APiUtils} = require('./utils/APiUtils');

const loginPayLoad = {userEmail:"supriya.pandit019@gmail.com",userPassword:"Pramod@01"};
const orderPayload = {orders:[{country: "Cuba", productOrderedId: "68a961459320a140fe1ca57a"}]};
let token;
let orderId;
let response;

test.beforeAll( async ()=> 
{
    //Login API
    const apiContext = await request.newContext();
    const apiUtils = new APiUtils(apiContext, loginPayLoad);
    response = await apiUtils.createOrder(orderPayload);

        

});


//Create order is success
test("Place the order", async ({page})=>
{
    // const apiUtils = new apiUtils(apiContext,loginPayLoad);
    // const orderId = createOrder(orderPayload);
    page.addInitScript(value => {

        window.localStorage.setItem('token', value)
    }, response.token);

    await page.goto("https://rahulshettyacademy.com/client/");

    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    const rows = page.locator("tbody tr");
    for(let i=0; i< await rows.count(); ++i)
    {
        const rowOrderId = await rows.nth(i).locator("th").textContent();
        if(response.orderId.includes(rowOrderId))
        {
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }

    const orderIdDetails =  await page.locator(".col-text").textContent();
    await page.pause();
    expect(response.orderId.includes(orderIdDetails)).toBeTruthy();


});

//verify if order created is showing in history page
//
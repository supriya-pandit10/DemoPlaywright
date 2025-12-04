const {test, expect, request} = require('@playwright/test');
const {APiUtils} = require('../utils/APiUtils');

const loginPayLoad = {userEmail:"supriya.pandit019@gmail.com",userPassword:"Pramod@01"};
const orderPayload = {orders:[{country: "Cuba", productOrderedId: "68a961459320a140fe1ca57a"}]};
let token;
let orderId;
let response;
const fakePayloadOrders = {data:[], message:"No Orders"}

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

    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/689094bb6f585eb60d5b9be6", 
    async route=> 
    {
        const response = await page.request.fetch(route.request());
        let body = JSON.stringify(fakePayloadOrders);
        route.fulfill(
            {
                response,
                body,
            }
        );
        //intercepting the response - API response->browser->{ playwright fakeresponse}->render data on front
    
    }
    )

    await page.locator("button[routerlink*='myorders']").click();
    await page.pause();
    // await page.locator("tbody").waitFor();
    // const rows = page.locator("tbody tr");

});

//verify if order created is showing in history page
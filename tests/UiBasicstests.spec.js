const {test, expect} = require('@playwright/test');


test('First Playwright test', async ({browser})=>
{
//playwright code
//step1-open browser
    const context = await browser.newContext();
    const page = await context.newPage();
    
    await page.goto("https://rahulshettyacademy.com/client/#/dashboard/dash");
    console.log(await page.title());
    //step2-enter u/p
//step3-click

});

test('Page Playwright test', async ({page})=>
{

    const userName = page.locator("[name='username']");
    const passWord = page.locator("[name='password']");
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    console.log(await page.title());
    await expect(page).toHaveTitle("OrangeHRM");
    await userName.fill("Admin");
    await passWord.fill("admin12");
    await page.locator("[type='submit']").click();
    console.log(await page.locator("p.oxd-text.oxd-text--p.oxd-alert-content-text").textContent());
    await expect(page.locator("p.oxd-text.oxd-text--p.oxd-alert-content-text")).toContainText('Invalid');

    await userName.fill('Admin');
    await passWord.fill('admin123');
    await page.locator("[type='submit']").click();
    //step2-enter u/p
//step3-click

});

test('Rahul Shetty Test Page', async({page})=>
{
    
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("#userEmail").fill("supriya.pandit019@gmail.com");
    await page.locator("#userPassword").fill("Pramod@01");
    await page.locator("#login").click();
    //console.log(await page.locator(".card-body b").first().textContent());
    await page.waitForLoadState("networkidle");
    console.log(await page.locator(".card-body b").allTextContents());

});

test("Register Activity", async({page})=>
{
    const register = page.locator("a.btn1");
    const firstName = page.locator("#firstName");
    const lastName = page.locator("#lastName");
    const email = page.locator("#userEmail");
    const phone = page.locator("#userMobile");
    const dropdown = page.locator("[formcontrolname='occupation']");
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await register.click();
    await firstName.fill("Priya");
    await lastName.fill("Pandit");
    await email.fill("mahamunisupriya@gmail.com");
    await phone.fill("9890909090");
    await dropdown.selectOption("3: Engineer");
    await page.locator("[type='radio']").last().click();
    await expect(page.locator("[type='radio']").last()).toBeChecked();
    console.log(await page.locator("[type='radio']").last().isChecked());
    page.pause();
    await page.locator("#userPassword").fill("abc@123");
    await page.locator("#confirmPassword").fill("abc@123");
    await page.locator("[type='checkbox']").click();
    await expect(page.locator("[type='checkbox']")).toBeChecked();
    await page.locator("[type='checkbox']").uncheck();
    expect(await page.locator("[type='checkbox']").isChecked()).toBeFalsy();
    
});

test.only("Child Window Handling", async({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    //page.route('**/*.{jpg,png, jpeg}', route=> route.abort());
    const userName = page.locator("#username");
    const signIn = page.locator("#signInBtn");
    page.on('request', request=> console.log(request.url()));
    page.on('response', Response => console.log(Response.url(), Response.status()));
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const documentLink = page.locator("[href*='documents-request']");
    
    const [newPage] = await Promise.all(
    [
        context.waitForEvent('page'), //listen for new page
        documentLink.click(),

    ])

    const text = await newPage.locator(".red").textContent();
    const arrayText = text.split("@")
    const domain = arrayText[1].split(" ")[0]
    console.log(text);
    console.log(domain);
    await page.locator("#username").fill(domain);
    //await page.pause();
    console.log(await page.locator("#username").inputValue());
});

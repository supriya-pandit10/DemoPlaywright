const {expect, test} = require('@playwright/test');

test("@Web Playwright Special Locators", async ({page})=>
{
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Employed").check();
    await page.getByLabel("Gender").selectOption("Female");
    await page.getByPlaceholder("Password").fill("abc@123");
    await page.getByRole("button",{name: 'Submit'}).click();
    const bool =  await page.getByText("Success! The Form has been submitted successfully!").isVisible();
    console.log(bool);
    await page.getByRole("link", {name: 'Shop'}).click();
    await page.locator("app-card").filter({hasText: 'Nokia Edge'}).getByRole("button").click();

    
});
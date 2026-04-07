const {test , expect}=require('@playwright/test');

test('Home page',async({page})=>{

    await page.goto("https://demoblaze.com/");
    const pageTitle = await page.title();
    console.log("Page title is :" , pageTitle);
    await expect(page).toHaveTitle("STORE");
    const pageurl=page.url();
    console.log("page url is :" , pageurl);
    await expect(page).toHaveURL("https://demoblaze.com/");
    await page.close();

})
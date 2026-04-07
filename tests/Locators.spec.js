import {test , expect} from '@playwright/test'

test('Locators' , async ({page})=>{

    await page.goto("https://www.demoblaze.com/")
    await page.click('#login2')

    await page.fill('#loginusername' ,'pavanol')
    await page.fill('#loginpassword', 'test@123')

    await page.click('//button[normalize-space()="Log in"]')

    const logoutlink =page.locator('text=Log out')
    await expect(logoutlink).toBeVisible()

    await page.close()
})


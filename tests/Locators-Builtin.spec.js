import{test , expect} from '@playwright/test'
import { type } from 'os';

test ('Locatorbuiltin' , async ({page})=>{

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    const logo= await page.getByAltText('company-branding')
    await expect(logo).toBeVisible();

    await page.getByPlaceholder('Username').fill("Admin")
    await page.getByPlaceholder('Password').fill("admin@123")

    await page.getByRole('button' , {type: 'submit'}).click()


    


})
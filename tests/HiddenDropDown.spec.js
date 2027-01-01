import {test, expect} from '@playwright/test'

test('Hidden DropDown Method', async ({page}) => {


    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    await page.locator("//input[@name='username']").fill("Admin")
        await page.locator("//input[@name='password']").fill("admin123")
        await page.locator("//button[@type='submit']").click()

         expect( page.locator("//li[@class='oxd-main-menu-item-wrapper'][2]").isVisible()).toBeTruthy()

        await page.locator("//li[@class='oxd-main-menu-item-wrapper'][2]").click()

       // expect(page.locator("//div[contains(text(),'Auto b58a65 21 title')]").isVisible()).toBeTruthy()

        await page.locator("(//div[@class='oxd-select-wrapper'])[3]").click()



        await page.waitForTimeout(3000)



        const optionList=await page.$$("//div[@role='listbox']//span")

    for (const option of optionList) {

        console.log(await option.textContent())


        if((await option.textContent()).includes("Account Assistant"))
        {
           await option.click()
         git tatus
            break;
        }


    }





        await page.locator("(//div[@role='listbox']//span)[8]").click()



        //expect(page.locator("//div[@class='oxd-select-option']//span[contains(text(),'Automaton Tester')]").isVisible()).toBeTruthy()

       // await page.locator("//div[@class='oxd-select-option']//span[contains(text(),'Automaton Tester')]").click()

    await page.waitForTimeout(5000)
}
)
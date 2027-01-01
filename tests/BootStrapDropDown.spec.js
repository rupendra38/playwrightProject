import {test, expect} from '@playwright/test'

test('BootStrap method', async ({page}) => {

    await page.goto("https://mdbootstrap.com/docs/standard/extended/multiselect/")

    // accepting cookie popUp
    await page.waitForSelector('#accept_cookies_btn', {state: 'visible'})
    await page.click("#accept_cookies_btn")

    //click on DropDown button
    //await page.locator("(//input[@class='form-control select-input'])[1]").click()

    // Getting numbers of optionn
   // const options = await page.locator("//div[@class='select-options-list']//div")

    //Assertion
    //await expect(options).toHaveCount(6)


   const optionList= await page.$$("//div[@class='select-options-list']//div")


    for(const list of optionList)
    {
       console.log( " list options are - "+await list.textContent())

        console.log( await list.textContent())
    }


})
import {test, expect} from '@playwright/test'

test('Auto Suggestion Method', async ({page}) => {

    await page.goto("https://www.redbus.in/")

    await page.locator("//input[@class='inputField___862dea' and @id='srcinput']").fill("Delhi")

    await expect(page.locator("//div[@class='treeViewContainer___5b0a47']//div[@class='listHeader___90a8b7']").isVisible())

    await page.waitForTimeout(5000)


    const option=await page.$$("//div[@class='treeViewContainer___5b0a47']//div[@class='listHeader___90a8b7']")



    for (const optionItem of option )
    {
        //console.log("values are - "+await optionItem.textContent())
        let value=await optionItem.textContent()
        if(value.includes("Majnu Ka Tilla"))
        await optionItem.click()
    }


    await page.waitForTimeout(5000)

})
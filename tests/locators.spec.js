import {test, expect} from '@playwright/test'

test('locators method', async ({page}) => {

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/")


    // Input box

    await expect(page.locator("//input[@id='name']")).toBeVisible();
    await expect(page.locator("//input[@id='name']")).toBeEmpty();
    await expect(page.locator("//input[@id='name']")).toBeEditable()
    await expect(page.locator("//input[@id='name']")).toBeEnabled();





    await page.locator("//input[@id='name']").fill("Hello Rupendra !")


// radio button select and validate

    //await page.locator("//input[@value='radio2']").check();
    await page.check("//input[@value='radio2']");
    await expect(page.locator("//input[@value='radio2']")).toBeChecked()
     expect(await page.locator("//input[@value='radio2']").isChecked()).toBeTruthy();

    // negative radio button
      expect(await page.locator("//input[@value='radio1']").isChecked()).toBeFalsy();




      // checkbox validation
      await page.locator("//input[@id='checkBoxOption1']").check();

      await expect(page.locator("//input[@id='checkBoxOption1']")).toBeChecked()

    await expect(page.locator("//input[@id='checkBoxOption1']").isChecked()).toBeTruthy()




    await page.locator("//input[@id='checkBoxOption2']").uncheck()




// custom wait
    await page.waitForTimeout(3000)


    


});
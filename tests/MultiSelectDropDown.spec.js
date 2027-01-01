import {test, expect} from '@playwright/test';

test('MultiSelect dropDown Test', async ({page}) => {


    await page.goto("https://testautomationpractice.blogspot.com/")

// select multiple option from dropdown
 //   await page.locator("#colors").selectOption(['Red','Green'])



    //Assertions in MultiSelect Dropdown
    //1 check number of option in DD
   // const options=await page.locator("#colors option")
   // await expect(options).toHaveCount(7)

        // 2 using javaScript to validate length of option
   // const options= await page.$$("#colors option")
   //  console.log("length of all optoins is "+options.length)
   //  expect(options.length).toBe(7)


    //3 check content in drpdown
   const content= await page.locator("#colors").textContent()
   expect(content.includes("Blue")).toBeTruthy()

    await page.waitForTimeout(5000)

})

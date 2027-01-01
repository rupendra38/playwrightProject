import {test, expect} from '@playwright/test';

test('dropDown Test', async ({page}) => {


        await page.goto("https://testautomationpractice.blogspot.com/");

// -------- select by label same as slect by value
        //await page.locator("#country").selectOption({label:"India"})

// --------select by visible Text
        //  await page.locator("#country").selectOption("India")
//---select by value
//await page.locator("#country").selectOption({value:"uk"})

        // -------- select by Index
        // await page.locator("#country").selectOption({index :1})


        // ------ select direct option
        // await page.selectOption("#country","Germany")


        // Get all available list in drop down Approach 1

        //const list = await page.locator("#country option")
        //await expect(list).toHaveCount(10)



    // 1 Get all available option in an array Approach 2
  // const options= await page.$$("#country option")

  //  console.log("available option from dropDown ",options.length)
//expect(options.length).toBe(10)


    // 2 check value  are available in  dropDown
   // const content = await page.locator("#country").textContent();
    //expect(content.includes("India")).toBeTruthy()



    // 3 check value in dropdown with enhanced for loop
    const allOption=await page.$$("#country")

    let  status=false


    for(const option of allOption)
    {
       //console.log(await option.textContent())
        let countryName=await option.textContent()
        if(countryName.includes("Brazil"))
        {
            status=true
        //  await  page.selectOption("#country",countryName);
            await page.locator("#country").selectOption(countryName)
            break;
        }


    }

     expect(status).toBeTruthy()

        await page.waitForTimeout(5000)



    }
)
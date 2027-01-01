import {test, expect} from '@playwright/test';

test('Assertion Demo', async ({page}) => {
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

    // 1 validate page URP

    await expect(page).toHaveURL("https://rahulshettyacademy.com/AutomationPractice/");


    // 2 validate page title
    await expect(page).toHaveTitle("Practice Page");

    // 3 validate element visibility
    const logoLocator = await page.locator("//img[@src='images/rs_logo.png']");
    await expect(logoLocator).toBeVisible();

    // 4 validate element is enabled
    const inputbox = await page.locator("//input[@id='displayed-text']")
    await expect(inputbox).toBeEnabled()

    const disableBtn = await page.locator("//input[@id='hide-textbox']")

    await disableBtn.click();


    // 5 validate expected disabled condition
    await expect(inputbox).toBeEditable()

    // 6 expect checkBox

    const checkBox = await page.locator("//input[@id='checkBoxOption2']")
    await checkBox.click()
    await expect(checkBox).toBeChecked()


    // 7radio button .. check its selected or not

    const raidoBtn = await page.locator("//input[@value='radio2']")
    await raidoBtn.click()
    await expect(raidoBtn).toBeChecked()

    // 8 check attribute is contains
    const inputBoxAttribute = await page.locator("//input[@id='name']")
    await expect(inputBoxAttribute).toHaveAttribute('placeholder', 'Enter Your Name')

// to have text expect full text match

    await expect(await page.locator("//h1")).toHaveText("Practice Page")

// partical match
    await expect(await page.locator("//h1")).toContainText("Pract")

// verify value on attribute
    const inputBoxSuggest = await page.locator("//input[@id='autocomplete']")
    inputBoxSuggest.fill("test@test.com")
    await expect(inputBoxSuggest).toHaveValue("test@test.com")


    // verify counts on element
    const dropDownlist=await page.locator("//select[@id='dropdown-class-example']")
    await expet(dropDownlist).toHaveCount(3)


    // negative assertion
    await expet(dropDownlist).not.toHaveCount(10)


});
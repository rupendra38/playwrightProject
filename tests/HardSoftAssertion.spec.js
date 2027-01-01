import {test, expect} from '@playwright/test'

test('softAssertion',async ({ page})=> {

    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

    await expect.soft(page).toHaveTitle("Practice Page not valid")
    await expect(page).toHaveURL("https://rahulshettyacademy.com/AutomationPractice/")

    await expect(page.locator("//h1")).toBeVisible();










});
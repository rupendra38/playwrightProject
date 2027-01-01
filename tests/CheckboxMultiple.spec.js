import {test, expect} from '@playwright/test';

test('multi checkbox', async ({page}) => {

await page.goto("https://rahulshettyacademy.com/AutomationPractice/");

const checkboxes=[
                            "//input[@id='checkBoxOption1']",
                            "//input[@id='checkBoxOption2']",
                            "//input[@id='checkBoxOption3']"
]


            for(const checkbox of checkboxes)
            {
                await page.locator(checkbox).check();


            }


            for(const checkbox of checkboxes) {

                if (page.locator(checkbox).isChecked()) {
                }
                await page.locator(checkbox).uncheck()


            }


      }
)
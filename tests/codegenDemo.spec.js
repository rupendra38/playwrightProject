import { test, expect } from '@playwright/test';

test('search trains and view sleeper availability', async ({ page }) => {
  const username = process.env.IRCTC_USERNAME;
  const password = process.env.IRCTC_PASSWORD;

  if (!username || !password) {
    throw new Error('Set IRCTC_USERNAME and IRCTC_PASSWORD before running this test.');
  }

  await page.goto('https://www.irctc.co.in/nget/train-search');
  await page.getByText('English').click();
  await page.locator('i.fa.fa-align-justify').click();
  await page.locator('button.search_btn').click();

  await page.getByRole('textbox', { name: 'User Name' }).fill(username);
  await page.getByRole('textbox', { name: 'Password' }).fill(password);
  await page.getByRole('button', { name: 'SIGN IN' }).click();

  const fromStation = page.getByRole('searchbox', {
    name: 'Enter From station. Input is',
  });
  await fromStation.fill('cktd');
  await page.getByRole('option', { name: 'CHITRAKUTDHAM KARWI - CKTD' }).click();

  const toStation = page.getByRole('searchbox', {
    name: 'Enter To station. Input is',
  });
  await toStation.fill('nzm');
  await toStation.press('Enter');

  await page.getByRole('button', { name: 'Search Trains' }).click();
  const sleeperAvailability = page.getByText('Sleeper (SL) Refresh').first();
  await expect(sleeperAvailability).toBeVisible();
  await sleeperAvailability.click();
  await page.getByText('Sat, 19 DecWL').click();
});

import { test, expect } from '@playwright/test';

//const { test, expect } = require('@playwright/test');









test('my first test', async ({ page }) => {


  await page.goto('');
 // await expect(page).toHaveTitle("Learn and Practice Automation | automateNow");
  await page.getByRole('link', { name: 'Form Fields' }).click();
  await page.getByRole('textbox',{name:'Name'}).fill("John");
  
  await page.getByRole('textbox',{name:'Password'}).fill("password1");
  await page.getByRole('checkbox', {name:'Water'}).click();
  await page.getByRole('radio', {name:'Red'}).click();
  await page.getByRole('combobox', {name:''}).selectOption('yes');
  let text=await page.getByText('Selenium').innerText();
  console.log(text);

  
  await expect(page).toHaveURL('https://practice-automation.com/form-fields/');
  await expect(page.getByRole('textbox', {name:'Name'})).toHaveValue('John');
  await expect(page.getByRole('checkbox', {name:'Water'})).toBeChecked();
  await expect(page.getByRole('radio', {name:'Red'})).toBeChecked();
  await expect(page.getByRole('combobox', {name:''})).toHaveValue('yes');
  console.log("Git");
  console.log("PR");
}
)
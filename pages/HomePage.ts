import {Page,expect} from '@playwright/test';

export class HomePage{
   readonly page: Page;

   constructor(page: Page) {
    this.page = page;
  }

   async goto() {
    await this.page.goto('https://practice-automation.com/');
  }

   async clickFormButton(){
   await this.page.getByRole('link', { name: 'Form Fields' }).click();
   }

   async verifySuccessfullClicking(){
    await expect(this.page).not.toHaveURL('https://practice-automation.com/form-fields/');
   }
}
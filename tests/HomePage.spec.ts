import { test } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test("HomePage test 1", async({page})=>{







    const homePage = new HomePage(page);
    await homePage.goto();
    await homePage.clickFormButton();
    //await homePage.verifySuccessfullClicking();
})
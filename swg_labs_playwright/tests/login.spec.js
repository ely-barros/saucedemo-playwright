const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/loginPage');

test.describe('Login', () => {
  test('login success', async ({ page, baseURL }) => {
    const loginPage = new LoginPage(page);
    await loginPage.openLogin(baseURL);
    await loginPage.login('standard_user', 'secret_sauce');

    await expect(page).toHaveURL(/.*inventory\.html/);
  });

  test('login error invalid password', async ({ page, baseURL }) => {
    const loginPage = new LoginPage(page);
    await loginPage.openLogin(baseURL);
    await loginPage.login('standard_user', 'wrong_password');

    const errorText = await loginPage.getErrorText();
    expect(errorText).toContain('Epic sadface');
  });
});



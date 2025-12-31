const {test, expect} = require('@playwright/test');
const { LoginPage } = require ('../pages/loginpage');
const { testData } = require ('../utils/testData')

test('login to Exacta Portal', async({page}) => {

  const login = new LoginPage(page);
  await login.goTo();
  await login.loginToExactaPortal(testData.valid.username,testData.valid.password);
  await expect(page.locator("//img[@id='portalLogo']")).toBeVisible();
  await page.close();
});

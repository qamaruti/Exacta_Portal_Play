const {test, expect} = require('@playwright/test');
const { LoginPage } = require ('../pages/loginpage');
const { testData } = require ('../utils/testData');
const { Utilities } = require ('../pages/utilities');


test('Verfiy the Utilities page', async({page}) => {

  const login = new LoginPage(page);
  await login.goTo();
  await login.loginToExactaPortal(testData.valid.username,testData.valid.password);
  
  const Utils = new Utilities(page);
  await Utils.Verify_Utilities();
  await expect(page.getByTitle('Utilities')).toBeVisible();
  await Utils.Verify_InterfaceExportTransactions();
  await expect(page.getByTitle('Interface Export Transactions')).toBeVisible();
  await Utils.Verify_InterfaceImportTransactions();
  await expect(page.getByTitle('Interface Import Transactions')).toBeVisible();
  await Utils.Verify_Containerlookuputility();
  await expect(page.getByTitle('Container Lookup Utility')).toBeVisible();
  await Utils.Verify_SortCodeConfiguration();
  await expect(page.getByTitle('Sort Code Configuration')).toBeVisible();
  await page.close();
});

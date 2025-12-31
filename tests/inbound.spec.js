const {test, expect} = require('@playwright/test');
const { LoginPage } = require ('../pages/loginpage');
const { testData } = require ('../utils/testData');
const { Inbondpage } = require ('../pages/inboundpage');


test('Verfiy the View All Putaway Orders', async({page}) => {

  const login = new LoginPage(page);
  await login.goTo();
  await login.loginToExactaPortal(testData.valid.username,testData.valid.password);
  
  const Inbond = new Inbondpage(page);
  await Inbond.Verify_Inbondlabel();
  await expect(page.getByTitle('Inbound')).toBeVisible();
  await Inbond.Verify_ViewAllPutawayOrders();
  await expect(page.locator("//a[@title='View All Putaway Orders']")).toBeVisible();
  await page.close();
});

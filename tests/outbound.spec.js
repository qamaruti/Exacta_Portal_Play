const {test, expect} = require('@playwright/test');
const { LoginPage } = require ('../pages/loginpage');
const { testData } = require ('../utils/testData');
const { Outboundpage } = require ('../pages/outboundpage');


test('Verfiy the View All Pick Orders', async({page}) => {

  const login = new LoginPage(page);
  await login.goTo();
  await login.loginToExactaPortal(testData.valid.username,testData.valid.password);
  
  const Outbound = new Outboundpage(page);
  await Outbound.Verify_Outboundlable()
  await expect(page.getByTitle('Outbound')).toBeVisible();
  await Outbound.Verify_ViewAllPickOrders();
  await expect(page.locator("//a[@title='View All Pick Orders']")).toBeVisible();
  await page.close();
});

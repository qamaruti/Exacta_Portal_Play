const {test, expect} = require('@playwright/test');
const { LoginPage } = require ('../pages/loginpage');
const { testData } = require ('../utils/testData');
const { InventoryMaintenance } = require ('../pages/inventorymaintenance');


test('Verfiy the InventoryMaintenance page', async({page}) => {

  const login = new LoginPage(page);
  await login.goTo();
  await login.loginToExactaPortal(testData.valid.username,testData.valid.password);
  
  const inventorymain = new InventoryMaintenance(page);
  await inventorymain.Verify_InventoryMaintenance();
  await expect(page.getByTitle('Inventory Maintenance')).toBeVisible();
 await inventorymain.Verify_ViewAllProducts();
  await expect(page.getByTitle('View All Products')).toBeVisible();
await inventorymain.Verify_ViewInventoryByLoc();
await expect(page.getByText('View All Inventory by Location')).toBeVisible();
await inventorymain.Verify_ViewInventoryByLocProdLot();
await expect(page.getByTitle('View Inventory by Loc, Prod and Lot')).toBeVisible();
  
await inventorymain.Verify_ViewAllCycleCount();
await expect(page.getByTitle('View All Cycle Counts')).toBeVisible();
 
await inventorymain.Verify_ViewAllContainers();
await expect(page.getByTitle('View All Containers')).toBeVisible();

  await page.close();
});

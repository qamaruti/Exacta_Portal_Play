const {test, expect} = require('@playwright/test');
const { LoginPage } = require ('../pages/loginpage');
const { testData } = require ('../utils/testData');
const { UsersandGroups } = require ('../pages/usersandgroupspage');


test('Verfiy the View All UsersandGroups', async({page}) => {

  const login = new LoginPage(page);
  await login.goTo();
  await login.loginToExactaPortal(testData.valid.username,testData.valid.password);
  
  const usersngroups = new UsersandGroups(page);
  await usersngroups.Verify_ViewAllusersandgroups();
  await expect(page.getByTitle('Users and Groups')).toBeVisible();

  await usersngroups.Verify_ViewAllusers();
  await expect(page.getByTitle('View All Users')).toBeVisible();
 
  await usersngroups.Verify_ViewAllgroups();
  await expect(page.getByTitle('View All Groups')).toBeVisible();
  await page.close();
  });

const {expect} = require('@playwright/test')


exports.UsersandGroups= class UsersandGroups{

/**
 * 
 * @param {import ('@playwright/test'),Page} page 
 */
constructor(page){
this.page=page;
this.UsersandGroupslabel = page.locator("//a[@id='mainMenuItem-13']");
this.ViewAllUsers = page.locator("//li[@title='View All Users']");
this.ViewAllGroups = page.locator("//a[@data-exacta-tab-text='View All Groups']")
    }
  
    async Verify_ViewAllusersandgroups(){
        await this.UsersandGroupslabel.click();    
    }
    async Verify_ViewAllusers(){
        await this.ViewAllUsers.click(); 
    }
    async Verify_ViewAllgroups(){
       await this.ViewAllGroups.click();
    }
}
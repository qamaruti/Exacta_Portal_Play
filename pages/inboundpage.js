const {expect} = require('@playwright/test');
const { LoginPage } = require('./loginpage');


exports.Inbondpage= class Inbondpage {

/**
 * 
 * @param {import ('@playwright/test'),Page} page 
 */
constructor(page){
this.page=page;
this.Inbondlabel = page.locator("//a[@id='mainMenuItem-3']");
this.ViewAllPutawayOrders = page.locator("//a[@data-exacta-tab-text='View All Putaway Orders']");

    }
  
    async Verify_Inbondlabel(){
        await this.Inbondlabel.click();}
     async Verify_ViewAllPutawayOrders(){
        await this.ViewAllPutawayOrders.click();
     
    }
}
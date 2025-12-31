const {expect} = require('@playwright/test')


exports.Outboundpage= class Outboundpage{

/**
 * 
 * @param {import ('@playwright/test'),Page} page 
 */
constructor(page){
this.page=page;
this.Outboundlabel = page.locator("//a[@id='mainMenuItem-2']");
this.ViewAllPickOrders = page.locator("//a[@data-exacta-menu-title='View All Pick Orders']");

    }
  
    async Verify_Outboundlable(){
        await this.Outboundlabel.click();
    }
        async Verify_ViewAllPickOrders(){
        await this.ViewAllPickOrders.click();
     
    }
}
const {expect} = require('@playwright/test')


exports.Utilities= class Utilities{

/**
 * 
 * @param {import ('@playwright/test'),Page} page 
 */
constructor(page){
this.page=page;
this.Utilitieslabel = page.locator("//a[@id='mainMenuItem-36']");
this.InterfaceExportTransactions = page.locator("//a[@data-exacta-menu-title='Interface Export Transactions']");
this.InterfaceImportTransactions = page.locator("//a[@data-exacta-menu-title='Interface Import Transactions']")
this.Containerlookuputility = page.locator("//a[@data-exacta-menu-title='Container Lookup Utility']")
this.SortCodeConfiguration = page.locator("//a[@data-exacta-menu-title='Sort Code Configuration']")
    }
  
    async Verify_Utilities(){
        await this.Utilitieslabel.click();
    }
        async Verify_InterfaceExportTransactions(){
        await this.InterfaceExportTransactions.click();
        }
        async Verify_InterfaceImportTransactions(){
        await this.InterfaceImportTransactions.click();
        }
        async Verify_Containerlookuputility(){
        await this.Containerlookuputility.click();
        } async Verify_SortCodeConfiguration(){
        await this.SortCodeConfiguration.click();
    }
}
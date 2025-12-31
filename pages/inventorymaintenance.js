const {expect} = require('@playwright/test')


exports.InventoryMaintenance= class InventoryMaintenance{

/**
 * 
 * @param {import ('@playwright/test'),Page} page 
 */
constructor(page){
this.page=page;
this.InventoryMaintenancelabel = page.locator("//a[@id='mainMenuItem-20']");
this.ViewAllProducts = page.locator("//a[@data-exacta-menu-title='View All Products']");
this.ViewInventoryByLoc = page.locator("//a[@data-exacta-menu-title='View Inventory by Loc']");
this.ViewInventoryByLocProdLot = page.locator("//a[@data-exacta-menu-title='View Inventory by Loc, Prod and Lot']")
this.ViewAllCycleCount = page.locator("//a[@data-exacta-menu-title='View All Cycle Counts']")
this.ViewAllContainers = page.locator("//a[@data-exacta-menu-title='View All Containers']")
    }

    async Verify_InventoryMaintenance()
    {
        await this.InventoryMaintenancelabel.click();
    }
        async Verify_ViewAllProducts()
        {
        await this.ViewAllProducts.click();
    }
        async Verify_ViewInventoryByLoc()
        {
        await this.ViewInventoryByLoc.click();
    }
        async Verify_ViewInventoryByLocProdLot()
        {
        await this.ViewInventoryByLocProdLot.click();
    }
        async Verify_ViewAllCycleCount()
        {
        await this.ViewAllCycleCount.click();
    }
        async Verify_ViewAllContainers()
        {
        await this.ViewAllContainers.click();
    }
}
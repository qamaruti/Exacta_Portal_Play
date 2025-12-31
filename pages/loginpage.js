const {expect} = require('@playwright/test')


exports.LoginPage= class LoginPage{

/**
 * 
 * @param {import ('@playwright/test'),Page} page 
 */
constructor(page){
this.page=page;
this.usernamefiled = page.locator('#login-username');
this.passwordfield = page.locator('#login-password');
this.loginbutton = page.locator("//div[@class='table-cell-middle exacta-button exacta-button-active']");

    }
    async goTo(){

        await this.page.goto('http://10.200.3.21/Portal/Login')
    }
    async loginToExactaPortal(username, password){
        await this.usernamefiled.fill(username);
        await this.passwordfield.fill(password);
        await this.loginbutton.click();
      
    }
}
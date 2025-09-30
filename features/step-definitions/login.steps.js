const { Given, When, Then } = require('@cucumber/cucumber');
const LoginPage = require('../pageobjects/login.page');

Given('estoy en la página de login', async () => {
    await LoginPage.open();
});
Given('estoy logueado como administrador', async () => {
    await LoginPage.open();
    await LoginPage.login('Admin', 'admin123');
    await expect(browser).toHaveUrl('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
});

When('ingreso las credenciales válidas', async () => {
    await LoginPage.login('Admin', 'admin123');
});

Then('debería ver el dashboard', async () => {
    await expect(browser).toHaveUrl('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
});

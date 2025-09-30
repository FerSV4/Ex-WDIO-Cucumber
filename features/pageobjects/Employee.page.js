const { Given, When, Then } = require('@cucumber/cucumber');
const employeePage = require('../pageobjects/Employee.page');
const LoginPage = require('../pageobjects/login.page');

Given('estoy logueado como administrador', async () => {
    await LoginPage.open();
    await LoginPage.login('Admin', 'admin123');
});

Given('estoy en la página de lista de empleados', async () => {
    await employeePage.openEmployeeList();
});

When('inicio el formulario para añadir un nuevo empleado con credenciales', async () => {
    await employeePage.clickAddEmployee();
});

When('relleno el formulario con nombre {string}, apellido {string}, id {string}, usuario {string} y contraseña {string}', 
    async (firstName, lastName, employeeId, username, password) => {
    await employeePage.fillEmployeeFormWithCredentials(firstName, lastName, employeeId, username, password);
    await employeePage.saveEmployee();
});

When('cierro sesión', async () => {
    await employeePage.logout();
});

When('inicio sesión con usuario {string} y contraseña {string}', async (username, password) => {
    await LoginPage.open();
    await LoginPage.login(username, password);
});

Then('debería ver el dashboard', async () => {
    await expect(browser).toHaveUrl('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
});

const { Given, When, Then } = require('@cucumber/cucumber');
const employeePage = require('../pageobjects/Employee.page');


Given('estoy en la página de lista de empleados', async () => {
    await employeePage.openEmployeeList();
});

When('inicio el formulario para añadir un nuevo empleado', async () => {
    await employeePage.clickAddEmployee();
});

When('relleno el formulario con nombre {string}, apellido {string} y id {string}', async (firstName, lastName, employeeId) => {
    await employeePage.fillEmployeeForm(firstName, lastName, employeeId);
    await employeePage.saveEmployee();
});

When('regreso a la lista de empleados', async () => {
    await employeePage.goToEmployeeListTab();
});

When('busco el empleado por nombre {string}', async (firstName) => {
    await employeePage.searchEmployeeByName(firstName);
});

Then('debería ver el empleado en la lista', async () => {
    const isVisible = await employeePage.isEmployeeInList();
    expect(isVisible).toBe(true);
});

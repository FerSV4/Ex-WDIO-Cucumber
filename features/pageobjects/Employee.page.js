class EmployeePage {
    get btnAdd() { return $('button.oxd-button--secondary*=Add'); }
    get inputFirstName() { return $('input[name="firstName"]'); }
    get inputLastName() { return $('input[name="lastName"]'); }
    get inputEmployeeId() { return $('input.oxd-input.oxd-input--active'); }
    get btnSave() { return $('button.oxd-button--secondary*=Save'); }
    get tabEmployeeList() { return $('=Employee List'); }
    get inputSearchName() { return $('input[placeholder="Type for hints..."]'); }
    get btnSearch() { return $('button.oxd-button--secondary*=Search'); }
    get tableResults() { return $('div.oxd-table.orangehrm-employee-list'); }

    async openEmployeeList() {
        await browser.url('https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewEmployeeList');
    }

    async clickAddEmployee() {
        await this.btnAdd.click();
    }

    async fillEmployeeForm(firstName, lastName, employeeId) {
        await this.inputFirstName.setValue(firstName);
        await this.inputLastName.setValue(lastName);
        await this.inputEmployeeId.setValue(employeeId);
    }

    async saveEmployee() {
        await this.btnSave.click();
    }

    async goToEmployeeListTab() {
        await this.tabEmployeeList.click();
    }

    async searchEmployeeByName(name) {
        await this.inputSearchName.setValue(name);
        await this.btnSearch.click();
    }

    async isEmployeeInList() {
        await browser.pause(3000); // Tiempo para que aparezca en la lista
        return await this.tableResults.isDisplayed();
    }
}

module.exports = new EmployeePage();

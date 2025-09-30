class EmployeePage {
    get btnAdd() { return $('button.oxd-button--secondary*=Add'); }
    get inputFirstName() { return $('input[name="firstName"]'); }
    get inputLastName() { return $('input[name="lastName"]'); }
    get inputEmployeeId() { return $('input.oxd-input.oxd-input--active'); }
    get toggleCreateLogin() { return $('span.oxd-switch-input'); }
    get inputUsername() { return $('input[autocomplete="off"]'); } 
    get inputPassword() { return $$('input[type="password"][autocomplete="off"]')[0]; }
    get inputConfirmPassword() { return $$('input[type="password"][autocomplete="off"]')[1]; }
    get btnSave() { return $('button.oxd-button--secondary*=Save'); }

    get profileDropdown() { return $('span.oxd-userdropdown-tab'); }
    get btnLogout() { return $('a=Logout'); }

    async openEmployeeList() {
        await browser.url('https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewEmployeeList');
    }

    async clickAddEmployee() {
        await this.btnAdd.click();
    }

    async fillEmployeeFormWithCredentials(firstName, lastName, employeeId, username, password) {
        await this.inputFirstName.setValue(firstName);
        await this.inputLastName.setValue(lastName);
        await this.inputEmployeeId.setValue(employeeId);
        await this.toggleCreateLogin.click();
        await this.inputUsername.setValue(username);
        await this.inputPassword.setValue(password);
        await this.inputConfirmPassword.setValue(password);
    }

    async saveEmployee() {
        await this.btnSave.click();
    }

    async logout() {
        await this.profileDropdown.click();
        await this.btnLogout.click();
    }
}

module.exports = new EmployeePage();

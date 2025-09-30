class LoginPage {
    get inputUsername() { return $('#txtUsername, input[name="username"], input[placeholder="Username"]'); }
    get inputPassword() { return $('#txtPassword, input[name="password"], input[placeholder="Password"]'); }
    get btnLogin() { return $('button[type="submit"]'); }

    async open() {
        await browser.url('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    }

    async login(username, password) {
        await this.inputUsername.setValue(username);
        await this.inputPassword.setValue(password);
        await this.btnLogin.click();
    }
}

module.exports = new LoginPage();

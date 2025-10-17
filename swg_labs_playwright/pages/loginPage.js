const { BasePage } = require('./basePage');

class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    this.USERNAME = '#user-name';
    this.PASSWORD = '#password';
    this.LOGIN_BUTTON = '#login-button';
    this.ERROR = "h3[data-test='error']";
  }

  async openLogin(baseUrl) {
    await this.open(baseUrl);
  }

  async login(username, password) {
    await this.page.fill(this.USERNAME, '');
    await this.page.fill(this.USERNAME, username);
    await this.page.fill(this.PASSWORD, '');
    await this.page.fill(this.PASSWORD, password);
    await this.page.click(this.LOGIN_BUTTON);
  }

  async getErrorText() {
    const error = await this.waitForVisible(this.ERROR);
    return await error.textContent();
  }
}

module.exports = { LoginPage };



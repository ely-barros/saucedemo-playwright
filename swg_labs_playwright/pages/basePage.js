class BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
  }

  async open(url) {
    await this.page.goto(url);
  }

  async waitForVisible(selector) {
    return this.page.waitForSelector(selector, { state: 'visible' });
  }

  async waitForClickable(selector) {
    // Playwright auto-waits for actions; ensure element is visible and enabled
    await this.page.waitForSelector(selector, { state: 'visible' });
    return this.page.locator(selector);
  }
}

module.exports = { BasePage };



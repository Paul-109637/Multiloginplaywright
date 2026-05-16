const { BasePage } = require('./base.page');

class RecruiterPage extends BasePage {
  async openDashboard() {
    await this.page.goto('/dashboard');
  }

  async createJob() {
    await this.page.click('text=Create Job');
  }
}

module.exports = { RecruiterPage };
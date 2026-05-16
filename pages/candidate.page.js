const { BasePage } = require('./base.page');

class CandidatePage extends BasePage {
  async openJobs() {
    await this.page.goto('/jobs');
  }

  async applyJob() {
    await this.page.click('text=Apply');
  }
}

module.exports = { CandidatePage };
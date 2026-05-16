const { test: base } = require('@playwright/test');

const test = base.extend({
  recruiterPage: async ({ browser }, use) => {
    const context = await browser.newContext({
      storageState: 'playwright/.auth/recruiter.json',
    });

    const page = await context.newPage();
    await use(page);
    await context.close();
  },

  candidatePage: async ({ browser }, use) => {
    const context = await browser.newContext({
      storageState: 'playwright/.auth/candidate.json',
    });

    const page = await context.newPage();
    await use(page);
    await context.close();
  },
});

module.exports = { test };
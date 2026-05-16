const { test } = require('../fixtures/roles.fixture');

test('Recruiter creates job + Candidate applies', async ({
  recruiterPage,
  candidatePage
}) => {

  await recruiterPage.goto('/dashboard');
  await recruiterPage.click('text=Create Job');

  await candidatePage.goto('/jobs');
  await candidatePage.click('text=Apply');
});
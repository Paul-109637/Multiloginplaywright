require('dotenv').config();
const { test: setup } = require('@playwright/test');

setup('recruiter auth', async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto(process.env.BASE_URL);

  await page.locator('input[name="password"]')
    .fill(process.env.APP_PASSWORD);

  await page.getByRole('button', { name: 'Submit' }).click();

  await page.locator('#recruitment-login-btn').click();

  await page.locator('input[name="username"]')
    .fill(process.env.RECRUITER_USER);

  await page.getByRole('button', { name: 'Continue' }).click();

  await page.locator('input[name="password"]')
    .fill(process.env.RECRUITER_PASS);

  await page.getByRole('button', { name: 'Login' }).click();

  await context.storageState({
    path: 'playwright/.auth/recruiter.json',
  });

  await context.close();
});


setup('candidate auth', async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto(process.env.BASE_URL);

  await page.locator('input[name="password"]')
    .fill(process.env.APP_PASSWORD);

  await page.getByRole('button', { name: 'Submit' }).click();

  await page.locator('#candidate-login-btn').click();

  await page.locator('#emailOrPhoneInput')
    .fill(process.env.CANDIDATE_EMAIL);

  await page.getByRole('button', { name: 'Continue' }).click();

  await page.locator('#password')
    .fill(process.env.CANDIDATE_PASS);

  await page.getByRole('button', { name: 'Login' }).click();

  await context.storageState({
    path: 'playwright/.auth/candidate.json',
  });

  await context.close();
});
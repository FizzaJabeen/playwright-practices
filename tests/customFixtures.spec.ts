import { test as base, expect } from '@playwright/test'

type TestData = { email: string; password: string };

const test = base.extend<{ testData: TestData; authenticatedUser: any }>({
  testData: async ({}, use) => {
    const data = { email: "user1@gmail.com", password: "pass123" };
    await use(data);
  },

  authenticatedUser: [async ({ page, testData }: { page: any; testData: TestData }, use: (arg: any) => Promise<void>) => {
    await page.goto('https://binaryville.com/account');

    const usernameInput = page.getByRole('textbox', { name: 'Email' });
    await usernameInput.fill(testData.email);

    const passwordInput = page.getByRole('textbox', { name: 'Password' });
    await passwordInput.fill(testData.password);

    const signInPage = page.getByRole('button', { name: 'Sign In' });
    await signInPage.click();

    await use(page);

  }, { auto: true }]
})

test('should login using test data', async ({ page , testData }) => {
  const url = page.url();
  expect(url).toContain(testData.password)  
})
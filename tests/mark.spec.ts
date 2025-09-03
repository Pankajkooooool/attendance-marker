import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
    // wait for 10 seconds
    await page.goto('https://app.kodnest.com/login');
    await page.waitForTimeout(1000);
    await page.getByRole('textbox', { name: 'your-email@gmail.com' }).click();
    await page.getByRole('textbox', { name: 'your-email@gmail.com' }).fill('');
    await page.getByRole('textbox', { name: 'Please enter your password' }).click();
    await page.getByRole('textbox', { name: 'Please enter your password' }).fill('');
    await page.waitForTimeout(2000);
    await page.getByRole('button', { name: 'Log In' }).click();
    await page.waitForTimeout(5000);
    await page.goto('https://app.kodnest.com/my-learning/home');
    // await expect(page.getByRole('button', { name: 'Mark Your Attendance' })).toBeVisible({timeout:1200000});
    await page.getByRole('button', { name: 'Mark Your Attendance' }).click({timeout:120000000});
});
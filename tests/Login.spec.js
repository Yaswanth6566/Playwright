const { test, expect } = require('@playwright/test');

test('Amazon iPhone search', async ({ page }) => {

    await page.goto('https://www.google.com/');

    await page.waitForTimeout(9000);

});
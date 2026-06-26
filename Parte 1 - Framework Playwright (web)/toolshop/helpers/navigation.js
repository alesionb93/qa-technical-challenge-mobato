import { expect } from '@playwright/test';

export async function goToHome(page) {

    await page.locator('[data-test="nav-home"]').click();

    await expect(
        page.locator('[data-test="product-name"]').first()
    ).toBeVisible({
        timeout: 30000
    });

}
import { expect } from '@playwright/test';
import { goToHome } from './navigation.js';

export async function addProductToCart(page, productName) {

  await goToHome(page);

  // Clica no LINK do produto (não no heading)
  await page
    .getByRole('link', {
      name: new RegExp(productName)
    })
    .first()
    .click();

  // Aguarda realmente navegar
  await page.waitForURL(/\/product\//);

  await expect(
    page.locator('[data-test="unit-price"]')
  ).toBeVisible();

  await page
    .locator('[data-test="add-to-cart"]')
    .click();

  await expect(
    page.getByRole('alert')
  ).toContainText(
    'Product added to shopping cart.'
  );
}
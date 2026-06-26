import { expect } from '@playwright/test';
import { goToHome } from './navigation.js';

export async function addProductToCart(page, productName) {

  // Volta para Home
  await goToHome(page);

  // Aguarda a Home estabilizar e os produtos renderizarem
  await expect(async () => {

    const products = page.locator('[data-test="product-name"]');

    expect(await products.count()).toBeGreaterThan(0);

  }).toPass({
    timeout: 30000,
    intervals: [500]
  });

  // Aguarda o produto específico aparecer
  const product = page.getByRole('heading', {
    name: productName,
    exact: true
  });

  await expect(product).toBeVisible({
    timeout: 30000
  });

  // Clica no produto
  await product.click();

  // Aguarda página do produto carregar
  await expect(
    page.locator('[data-test="add-to-cart"]')
  ).toBeVisible({
    timeout: 30000
  });

  // Adiciona ao carrinho
  await page.locator('[data-test="add-to-cart"]').click();

  // Aguarda mensagem de sucesso
  await expect(
    page.locator('.toast-message').filter({
      hasText: 'Product added to shopping cart.'
    })
  ).toBeVisible({
    timeout: 30000
  });

}
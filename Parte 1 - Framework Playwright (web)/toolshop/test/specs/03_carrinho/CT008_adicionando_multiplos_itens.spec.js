import { test, expect } from '@playwright/test';

import { login } from '../../../helpers/login.js';
import { addProductToCart } from '../../../helpers/cart.js';

////////////////////////////////////////////////////////////
// CT008 - Deve adicionar múltiplos produtos ao carrinho
//
// Objetivo:
// Validar que múltiplos produtos podem ser adicionados ao
// carrinho e que seus dados e o valor total da compra são
// apresentados corretamente.
//
// Fluxo:
// 1. Realiza o login com um usuário válido
// 2. Adiciona três produtos ao carrinho
// 3. Acessa o carrinho
// 4. Valida os dados de cada produto
// 5. Confirma o valor total da compra
////////////////////////////////////////////////////////////

test.describe('Carrinho', () => {

  test('CT008 @regression @cart - Deve adicionar múltiplos produtos ao carrinho', async ({ page }) => {

    // ---------- Autenticação ----------
    // Realiza o login utilizando o helper compartilhado da suíte.
    await login(page);

    // ---------- Carrinho ----------
    // Adiciona os produtos que serão utilizados nas validações.
    await addProductToCart(page, 'Combination Pliers');
    await addProductToCart(page, 'Pliers');
    await addProductToCart(page, 'Bolt Cutters');

    // Acessa o carrinho para validar os itens adicionados.
    await page.locator('[data-test="nav-cart"]').click();

    const productTitles = page.locator('[data-test="product-title"]');
    const quantities = page.locator('[data-test="product-quantity"]');
    const prices = page.locator('[data-test="product-price"]');
    const totals = page.locator('[data-test="line-price"]');

    // Aguarda o carregamento completo dos produtos no carrinho.
    await expect(productTitles).toHaveCount(3, {
      timeout: 30000
    });

    // ---------- Validações ----------
    // Confirma os dados do primeiro produto adicionado.
    await expect(productTitles.nth(0)).toHaveText('Combination Pliers');
    await expect(quantities.nth(0)).toHaveValue('1');
    await expect(prices.nth(0)).toHaveText('$14.15');
    await expect(totals.nth(0)).toHaveText('$14.15');

    // Confirma os dados do segundo produto adicionado.
    await expect(productTitles.nth(1)).toHaveText('Pliers');
    await expect(quantities.nth(1)).toHaveValue('1');
    await expect(prices.nth(1)).toHaveText('$12.01');
    await expect(totals.nth(1)).toHaveText('$12.01');

    // Confirma os dados do terceiro produto adicionado.
    await expect(productTitles.nth(2)).toHaveText('Bolt Cutters');
    await expect(quantities.nth(2)).toHaveValue('1');
    await expect(prices.nth(2)).toHaveText('$48.41');
    await expect(totals.nth(2)).toHaveText('$48.41');

    // Confirma que o valor total da compra corresponde à soma
    // dos produtos adicionados ao carrinho.
    await expect(
      page.locator('[data-test="cart-total"]')
    ).toHaveText('$74.57');

  });

});
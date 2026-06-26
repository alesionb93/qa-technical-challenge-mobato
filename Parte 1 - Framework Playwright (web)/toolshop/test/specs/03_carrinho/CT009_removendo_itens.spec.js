import { test, expect } from '@playwright/test';

import { login } from '../../../helpers/login.js';
import { addProductToCart } from '../../../helpers/cart.js';

////////////////////////////////////////////////////////////
// CT009 - Deve remover um produto do carrinho
//
// Objetivo:
// Validar que um produto pode ser removido do carrinho e
// que os itens restantes e o valor total da compra são
// atualizados corretamente.
//
// Fluxo:
// 1. Realiza o login com um usuário válido
// 2. Adiciona três produtos ao carrinho
// 3. Remove o primeiro produto
// 4. Valida os itens restantes
// 5. Confirma o recálculo do valor total
////////////////////////////////////////////////////////////

test.describe('Carrinho', () => {

  test('CT009 @regression @cart - Deve remover um produto do carrinho', async ({ page }) => {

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

    const products = page.locator('[data-test="product-title"]');

    // Aguarda o carregamento completo dos produtos no carrinho.
    await expect(products).toHaveCount(3);

    // Remove o primeiro produto da lista.
    await page
      .locator('table tbody tr')
      .first()
      .locator('a.btn-danger')
      .click();

    // Aguarda a atualização da lista de produtos após a remoção.
    await expect(products).toHaveCount(2, {
      timeout: 30000
    });

    // ---------- Validações ----------
    // Confirma os dados do primeiro produto restante.
    await expect(products.nth(0)).toHaveText('Pliers');

    await expect(
      page.locator('[data-test="product-quantity"]').nth(0)
    ).toHaveValue('1');

    await expect(
      page.locator('[data-test="product-price"]').nth(0)
    ).toHaveText('$12.01');

    await expect(
      page.locator('[data-test="line-price"]').nth(0)
    ).toHaveText('$12.01');

    // Confirma os dados do segundo produto restante.
    await expect(products.nth(1)).toHaveText('Bolt Cutters');

    await expect(
      page.locator('[data-test="product-quantity"]').nth(1)
    ).toHaveValue('1');

    await expect(
      page.locator('[data-test="product-price"]').nth(1)
    ).toHaveText('$48.41');

    await expect(
      page.locator('[data-test="line-price"]').nth(1)
    ).toHaveText('$48.41');

    // Confirma que o valor total da compra foi recalculado
    // após a remoção do produto.
    await expect(
      page.locator('[data-test="cart-total"]')
    ).toHaveText('$60.42');

  });

});
import { test, expect } from '@playwright/test';

import { login } from '../../../helpers/login.js';
import { addProductToCart } from '../../../helpers/cart.js';

////////////////////////////////////////////////////////////
// CT007 - Deve atualizar o valor total ao alterar a
// quantidade do produto
//
// Objetivo:
// Validar que, ao alterar a quantidade de um item no
// carrinho, o sistema recalcula corretamente o subtotal
// e o valor total da compra.
//
// Fluxo:
// 1. Realiza o login com um usuário válido
// 2. Adiciona um produto ao carrinho
// 3. Altera a quantidade do produto
// 4. Valida o recálculo dos valores da compra
////////////////////////////////////////////////////////////

test.describe('Carrinho', () => {

  test('CT007 @regression @cart @calculation - Deve atualizar o valor total ao alterar a quantidade do produto', async ({ page }) => {

    // ---------- Autenticação ----------
    // Realiza o login utilizando o helper compartilhado da suíte.
    await login(page);

    // ---------- Carrinho ----------
    // Adiciona o produto que será utilizado nas validações.
    await addProductToCart(page, 'Combination Pliers');

    // Acessa o carrinho para alterar a quantidade do item.
    await page.locator('[data-test="nav-cart"]').click();

    const quantity = page.locator('[data-test="product-quantity"]');

    // Aguarda o carregamento do carrinho antes da alteração.
    await expect(quantity).toBeVisible();

    // Atualiza a quantidade do produto e confirma a alteração.
    await quantity.fill('5');
    await quantity.press('Enter');

    // Aguarda a confirmação de que a atualização foi processada.
    await expect(
      page.getByRole('alert', {
        name: 'Product quantity updated.'
      })
    ).toBeVisible({
      timeout: 30000
    });

    // ---------- Validações ----------
    // Confirma que a quantidade do produto foi atualizada.
    await expect(quantity).toHaveValue('5');

    // Valida que o preço unitário permanece inalterado.
    await expect(
      page.locator('[data-test="product-price"]')
    ).toHaveText('$14.15');

    // Confirma que o subtotal foi recalculado de acordo com
    // a nova quantidade informada.
    await expect(
      page.locator('[data-test="line-price"]')
    ).toHaveText('$70.75');

    // Valida que o valor total da compra acompanha o subtotal.
    // Atualmente este assert evidencia um defeito conhecido da
    // aplicação, onde o total permanece em $14.15.
    await expect(
      page.locator('[data-test="cart-total"]')
    ).toHaveText('$70.75');

  });

});
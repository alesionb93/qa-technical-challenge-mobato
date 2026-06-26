import { test, expect } from '@playwright/test';

import { login } from '../../../helpers/login.js';
import { addProductToCart } from '../../../helpers/cart.js';

////////////////////////////////////////////////////////////
// CT006 - Deve adicionar um produto ao carrinho
//
// Objetivo:
// Validar que um produto pode ser adicionado ao carrinho
// e que suas informações são apresentadas corretamente.
//
// Fluxo:
// 1. Realiza o login com um usuário válido
// 2. Adiciona um produto ao carrinho
// 3. Acessa o carrinho
// 4. Valida os dados do produto e o total da compra
////////////////////////////////////////////////////////////

test.describe('Carrinho', () => {

  test('CT006 @smoke @regression @cart @critical - Deve adicionar um produto ao carrinho', async ({ page }) => {
    
    // ---------- Autenticação ----------
    // Realiza o login utilizando o helper compartilhado da suíte.
    await login(page);

    // ---------- Carrinho ----------
    // Adiciona o produto ao carrinho de compras.
    await addProductToCart(page, 'Combination Pliers');

    // Acessa o carrinho para validar os itens adicionados.
    await page.locator('[data-test="nav-cart"]').click();

    // Aguarda o carregamento das informações do carrinho.
    await expect(
      page.locator('[data-test="product-title"]')
    ).toBeVisible({
      timeout: 30000
    });

    // ---------- Validações ----------
    // Confirma que o produto adicionado corresponde ao esperado.
    await expect(
      page.locator('[data-test="product-title"]')
    ).toHaveText('Combination Pliers');

    // Valida que a quantidade inicial do produto é igual a uma unidade.
    await expect(
      page.locator('[data-test="product-quantity"]')
    ).toHaveValue('1');

    // Confirma que o preço unitário do produto está correto.
    await expect(
      page.locator('[data-test="product-price"]')
    ).toHaveText('$14.15');

    // Valida que o subtotal corresponde ao valor do produto.
    await expect(
      page.locator('[data-test="line-price"]')
    ).toHaveText('$14.15');

    // Confirma que o total da compra foi calculado corretamente.
    await expect(
      page.locator('[data-test="cart-total"]')
    ).toHaveText('$14.15');

  });

});
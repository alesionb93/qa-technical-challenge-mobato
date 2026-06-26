import { test, expect } from '@playwright/test';

import { login } from '../../../helpers/login.js';
import { addProductToCart } from '../../../helpers/cart.js';

////////////////////////////////////////////////////////////
// CT010 - Deve limpar completamente o carrinho
//
// Objetivo:
// Validar que é possível remover todos os produtos do
// carrinho, deixando-o vazio e exibindo a mensagem
// correspondente.
//
// Fluxo:
// 1. Realiza o login com um usuário válido
// 2. Adiciona um produto ao carrinho
// 3. Acessa o carrinho
// 4. Remove o produto
// 5. Valida que o carrinho está vazio
////////////////////////////////////////////////////////////

test.describe('Carrinho', () => {

  test('CT010 @regression @cart - Deve limpar completamente o carrinho', async ({ page }) => {

    // ---------- Autenticação ----------
    // Realiza o login utilizando o helper compartilhado da suíte.
    await login(page);

    // ---------- Carrinho ----------
    // Adiciona o produto que será utilizado durante o teste.
    await addProductToCart(page, 'Combination Pliers');

    // Aguarda a confirmação da inclusão do produto no carrinho
    // antes de prosseguir com a navegação.
    const addedToast = page.getByRole('alert', {
      name: 'Product added to shopping cart.'
    });

    await expect(addedToast).toBeVisible({
      timeout: 30000
    });

    await expect(addedToast).toBeHidden({
      timeout: 30000
    });

    // Acessa o carrinho para validar o produto adicionado.
    await page.locator('[data-test="nav-cart"]').click();

    const products = page.locator('[data-test="product-title"]');

    // Aguarda o carregamento completo do carrinho.
    await expect(products.first()).toBeVisible({
      timeout: 30000
    });

    await expect(products).toHaveCount(1);

    // Remove o único produto presente no carrinho.
    const removeButton = page
      .locator('table tbody tr')
      .first()
      .locator('a.btn-danger');

    await expect(removeButton).toBeVisible({
      timeout: 30000
    });

    await removeButton.click();

    // Aguarda a atualização da lista de produtos após a remoção.
    await expect(products).toHaveCount(0, {
      timeout: 30000
    });

    // ---------- Validações ----------
    // Confirma que o carrinho foi esvaziado com sucesso.
    await expect(
      page.getByText('The cart is empty. Nothing to display.')
    ).toBeVisible({
      timeout: 30000
    });

  });

});
import { test, expect } from '@playwright/test';

import { login } from '../../../helpers/login.js';
import { addProductToCart } from '../../../helpers/cart.js';
import { createCreditCard } from '../../../helpers/testDataFactory.js';

////////////////////////////////////////////////////////////
// CT011 - Deve concluir uma compra utilizando cartão de
// crédito
//
// Objetivo:
// Validar que um usuário autenticado consegue concluir uma
// compra utilizando cartão de crédito, percorrendo todas
// as etapas do processo de checkout.
//
// Fluxo:
// 1. Realiza o login com um usuário válido
// 2. Adiciona um produto ao carrinho
// 3. Inicia o processo de checkout
// 4. Informa o endereço de cobrança
// 5. Efetua o pagamento com cartão de crédito
// 6. Valida a conclusão da compra
////////////////////////////////////////////////////////////

test.describe('Checkout', () => {

  test('CT011 @smoke @regression @checkout @payment @credit-card @critical - Deve concluir uma compra utilizando cartão de crédito', async ({ page }) => {

    // ---------- Autenticação ----------
    // Realiza o login utilizando o helper compartilhado da suíte.
    await login(page);

    // ---------- Carrinho ----------
    // Adiciona o produto que será utilizado durante o checkout.
    await addProductToCart(page, 'Combination Pliers');

    // Acessa o carrinho para validar os dados da compra.
    await page.locator('[data-test="nav-cart"]').click();

    await expect(
      page.locator('[data-test="product-title"]')
    ).toBeVisible({
      timeout: 30000
    });

    // ---------- Validações ----------
    // Confirma que o produto e o valor total do carrinho
    // correspondem ao esperado antes de iniciar o checkout.
    await expect(
      page.locator('[data-test="product-title"]')
    ).toHaveText('Combination Pliers');

    await expect(
      page.locator('[data-test="cart-total"]')
    ).toHaveText('$14.15');

    // ---------- Checkout ----------
    // Avança pelas etapas iniciais do processo de checkout.
    await page.locator('[data-test="proceed-1"]').click();

    await expect(
      page.locator('[data-test="proceed-2"]')
    ).toBeVisible({
      timeout: 30000
    });

    await page.locator('[data-test="proceed-2"]').click();

    // ---------- Endereço de cobrança ----------
    // Preenche o número do endereço e aguarda o preenchimento
    // automático dos demais campos antes de prosseguir.
    const houseNumber = page.locator('[data-test="house_number"]');
    const street = page.locator('[data-test="street"]');
    const city = page.locator('[data-test="city"]');
    const state = page.locator('[data-test="state"]');
    const proceed3 = page.locator('[data-test="proceed-3"]');

    await expect(houseNumber).toBeVisible({
      timeout: 30000
    });

    await expect(houseNumber).toBeEditable({
      timeout: 30000
    });

    await expect(async () => {

      // Garante que o campo esteja disponível antes de iniciar
      // o preenchimento.
      await houseNumber.waitFor({
        state: 'visible'
      });

      // Limpa o valor existente e informa um novo número.
      await houseNumber.click({
        clickCount: 3,
        force: true
      });

      await houseNumber.press('Control+A');
      await houseNumber.press('Delete');

      await houseNumber.pressSequentially('123', {
        delay: 80
      });

      await expect(houseNumber).toHaveValue('123');

      // Aguarda o preenchimento automático do endereço e a
      // liberação da próxima etapa do checkout.
      await houseNumber.press('Tab');

      await expect(street).not.toHaveValue('');
      await expect(city).not.toHaveValue('');
      await expect(state).not.toHaveValue('');

      await expect(proceed3).toBeEnabled();

    }).toPass({
      timeout: 30000,
      intervals: [500]
    });

    await proceed3.click();

    // ---------- Pagamento ----------
    // Gera dinamicamente os dados do cartão utilizando
    // uma Factory de dados de teste.

    const card = createCreditCard();

    await expect(
      page.locator('[data-test="payment-method"]')
    ).toBeVisible({
      timeout: 30000
    });

    await page
      .locator('[data-test="payment-method"]')
      .selectOption('credit-card');

    await page
      .locator('[data-test="credit_card_number"]')
      .fill(card.number);

    await page
      .locator('[data-test="expiration_date"]')
      .fill(card.expiration);

    await page
      .locator('[data-test="cvv"]')
      .fill(card.cvv);

    await page
      .locator('[data-test="card_holder_name"]')
      .fill(card.holder);

    // ---------- Finalização ----------
    // Finaliza o processo de compra após validar que a ação
    // está disponível.

    const finishButton = page.locator('[data-test="finish"]');

    await expect(finishButton).toBeEnabled({
      timeout: 30000
    });

    await finishButton.click();

    // ---------- Validações ----------
    // Confirma que o pagamento foi processado com sucesso.

    await expect(
      page.locator('[data-test="payment-success-message"]')
    ).toHaveText(
      'Payment was successful',
      {
        timeout: 30000
      }
    );

  });

});
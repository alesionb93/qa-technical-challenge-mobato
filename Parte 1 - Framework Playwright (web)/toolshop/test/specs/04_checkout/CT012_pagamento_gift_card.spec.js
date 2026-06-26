import { createGiftCard } from '../../../helpers/testDataFactory.js';
import { test, expect } from '@playwright/test';

import { login } from '../../../helpers/login.js';
import { goToHome } from '../../../helpers/navigation.js';

////////////////////////////////////////////////////////////
// CT012 - Deve concluir uma compra utilizando Gift Card
//
// Objetivo:
// Validar que um usuário autenticado consegue concluir uma
// compra utilizando um Gift Card como forma de pagamento,
// percorrendo todas as etapas do processo de checkout.
//
// Fluxo:
// 1. Realiza o login com um usuário válido
// 2. Navega até a página inicial
// 3. Seleciona um produto e o adiciona ao carrinho
// 4. Inicia o processo de checkout
// 5. Informa o endereço de cobrança
// 6. Seleciona o pagamento via Gift Card
// 7. Valida a conclusão da compra
////////////////////////////////////////////////////////////

test.describe('Checkout', () => {

  test('CT012 @regression @checkout @payment @gift-card - Deve concluir uma compra utilizando Gift Card', async ({ page }) => {

    // ---------- Autenticação ----------
    // Realiza o login utilizando o helper compartilhado da suíte.
    await login(page);

    // ---------- Navegação ----------
    // Retorna à página inicial para iniciar o fluxo de compra.
    await goToHome(page);

    // Aguarda o carregamento completo da lista de produtos.
    await expect(async () => {

      const product = page.getByRole('heading', {
        name: 'Pliers',
        exact: true
      });

      await expect(product).toBeVisible();

    }).toPass({
      timeout: 30000,
      intervals: [500]
    });

    // ---------- Seleção do produto ----------
    // Acessa os detalhes do produto que será utilizado no checkout.
    const product = page.getByRole('heading', {
      name: 'Pliers',
      exact: true
    });

    await product.click();

    // ---------- Carrinho ----------
    // Adiciona o produto ao carrinho e aguarda a confirmação
    // da operação.
    const addToCart = page.locator('[data-test="add-to-cart"]');

    await expect(addToCart).toBeVisible({
      timeout: 30000
    });

    await expect(addToCart).toBeEnabled();

    await addToCart.click();

    await expect(
      page.locator('.toast-message').filter({
        hasText: 'Product added to shopping cart.'
      })
    ).toBeVisible({
      timeout: 30000
    });

    // Acessa o carrinho para validar os dados da compra.
    await page.locator('[data-test="nav-cart"]').click();

    // ---------- Validações ----------
    // Confirma que o produto e o valor total do carrinho
    // correspondem ao esperado antes de iniciar o checkout.
    await expect(
      page.locator('[data-test="product-title"]')
    ).toHaveText('Pliers');

    await expect(
      page.locator('[data-test="cart-total"]')
    ).toHaveText('$12.01');

    // ---------- Checkout ----------
    // Avança pelas etapas iniciais do processo de checkout.
    await page.locator('[data-test="proceed-1"]').click();

    await expect(
      page.locator('[data-test="proceed-2"]')
    ).toBeVisible({
      timeout: 30000
    });

    await page.locator('[data-test="proceed-2"]').click();

// ==========================
// Billing Address
// ==========================

    // Aguarda a tela terminar de renderizar
    await expect(
      page.getByText('House number', {
        exact: true
      })
    ).toBeVisible({
      timeout: 30000
    });

    const houseNumber = page.locator('[data-test="house_number"]');
    const street = page.locator('[data-test="street"]');
    const city = page.locator('[data-test="city"]');
    const state = page.locator('[data-test="state"]');
    const proceed3 = page.locator('[data-test="proceed-3"]');

    // Aguarda o campo ficar realmente utilizável
    await expect(houseNumber).toBeVisible({
      timeout: 30000
    });

    await expect(houseNumber).toBeEditable({
      timeout: 30000
    });

    // Tenta preencher até realmente funcionar
    await expect(async () => {

      // força foco
      await houseNumber.focus();

      await expect(houseNumber).toBeFocused();

      // limpa completamente
      await houseNumber.press('Control+A');
      await houseNumber.press('Delete');

      // digita lentamente como um usuário
      await houseNumber.pressSequentially('123', {
        delay: 100
      });

      // garante que realmente digitou
      expect(await houseNumber.inputValue()).toBe('123');

    }).toPass({
      timeout: 30000,
      intervals: [500]
    });

    // dispara o blur que consulta o endereço
    await houseNumber.press('Tab');

    // espera a API preencher os campos
    await expect(street).not.toHaveValue('', {
      timeout: 30000
    });

    await expect(city).not.toHaveValue('', {
      timeout: 30000
    });

    await expect(state).not.toHaveValue('', {
      timeout: 30000
    });

    // espera o botão habilitar
    await expect(async () => {

      expect(await proceed3.isEnabled()).toBeTruthy();

    }).toPass({
      timeout: 30000,
      intervals: [500]
    });

    await proceed3.click();

    // ---------- Pagamento ----------
    // Seleciona o pagamento via Gift Card e informa os
    // dados necessários para concluir a compra.

    const paymentMethod = page.locator('[data-test="payment-method"]');

    await expect(paymentMethod).toBeVisible({
      timeout: 30000
    });

    await paymentMethod.selectOption('gift-card');

    // Gera um Gift Card diferente a cada execução
    const giftCardData = createGiftCard();

    const giftCard = page.locator('[data-test="gift_card_number"]');

    await expect(giftCard).toBeVisible({
      timeout: 30000
    });

    await giftCard.fill(giftCardData.number);

    const validationCode = page.locator('[data-test="validation_code"]');

    await expect(validationCode).toBeVisible({
      timeout: 30000
    });

await validationCode.fill(giftCardData.validationCode);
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
    ).toBeVisible({
      timeout: 30000
    });

    await expect(
      page.locator('[data-test="payment-success-message"]')
    ).toHaveText('Payment was successful');

  });

});
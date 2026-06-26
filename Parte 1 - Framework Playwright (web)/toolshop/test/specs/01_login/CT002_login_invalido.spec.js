import { test, expect } from '@playwright/test';

////////////////////////////////////////////////////////////
// CT002 - Não deve permitir login com credenciais inválidas
//
// Objetivo:
// Validar que o sistema impede a autenticação quando são
// informadas credenciais inválidas, exibindo uma mensagem
// de erro e mantendo o usuário na tela de login.
//
// Fluxo:
// 1. Acessa a aplicação
// 2. Navega até a tela de login
// 3. Informa credenciais inválidas
// 4. Tenta realizar a autenticação
// 5. Valida a mensagem de erro e permanência na tela de login
////////////////////////////////////////////////////////////

test.describe('Login', () => {

  test('CT002 @regression @login @negative - Não deve permitir login com credenciais inválidas', async ({ page }) => {
  
    // ---------- Inicialização ----------
    // Acessa a aplicação para iniciar o fluxo de autenticação.
    await page.goto('https://practicesoftwaretesting.com/');

    // ---------- Tentativa de login ----------
    // Navega até a tela de login e informa credenciais inválidas.
    await page.locator('[data-test="nav-sign-in"]').click();

    await page.locator('[data-test="email"]').fill('login-invalido@gmail.com');
    await page.locator('[data-test="password"]').fill('teste12345');

    // Envia a solicitação de autenticação.
    await page.locator('[data-test="login-submit"]').click();

    // ---------- Validações ----------
    // Confirma que o sistema apresenta uma mensagem informando
    // que as credenciais fornecidas são inválidas.
    await expect(page.locator('[data-test="login-error"]')).toBeVisible();
    await expect(page.locator('[data-test="login-error"]')).toContainText(
      'Invalid email or password'
    );

    // Valida que o usuário permanece na tela de login após
    // a tentativa de autenticação sem sucesso.
    await expect(page).toHaveURL(/auth\/login/);

  });

});
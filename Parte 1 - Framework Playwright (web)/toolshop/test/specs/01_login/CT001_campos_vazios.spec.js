import { test, expect } from '@playwright/test';

////////////////////////////////////////////////////////////
// CT001 - Não deve permitir login com campos obrigatórios vazios
//
// Objetivo:
// Validar que o sistema impede a autenticação quando os
// campos obrigatórios de e-mail e senha não são preenchidos.
//
// Fluxo:
// 1. Acessa a aplicação
// 2. Navega até a tela de login
// 3. Tenta autenticar sem preencher as credenciais
// 4. Valida as mensagens de obrigatoriedade dos campos
////////////////////////////////////////////////////////////

test.describe('Login', () => {

  test('CT001 @smoke @regression @login @negative - Não deve permitir login com campos obrigatórios vazios', async ({ page }) => {

    // ---------- Inicialização ----------
    // Acessa a aplicação para iniciar o fluxo de autenticação.
    await page.goto('https://practicesoftwaretesting.com/');

    // ---------- Tentativa de login ----------
    // Navega até a tela de login e tenta autenticar sem informar
    // e-mail e senha.
    await page.locator('[data-test="nav-sign-in"]').click();
    await page.locator('[data-test="login-submit"]').click();

    // ---------- Validações ----------
    // Confirma que o sistema apresenta as mensagens indicando
    // que os campos obrigatórios devem ser preenchidos.
    await expect(page.getByText('Email is required')).toBeVisible();
    await expect(page.getByText('Password is required')).toBeVisible();

  });

});
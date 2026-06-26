import { test, expect } from '@playwright/test';

import { login } from '../../../helpers/login.js';

////////////////////////////////////////////////////////////
// CT004 - Deve realizar login e logout com sucesso
//
// Objetivo:
// Validar que um usuário autenticado consegue encerrar sua
// sessão com sucesso, sendo redirecionado para a tela de login.
//
// Fluxo:
// 1. Realiza o login com credenciais válidas
// 2. Acessa o menu do usuário
// 3. Executa o logout
// 4. Valida o retorno para a tela de login
////////////////////////////////////////////////////////////

test.describe('Login', () => {

test('CT004 @smoke @regression @logout @critical - Deve realizar login e logout com sucesso', async ({ page }) => {
  
    // ---------- Autenticação ----------
    // Realiza o login utilizando o helper compartilhado da suíte.
    await login(page);

    // Confirma que o usuário acessou a área autenticada.
    await expect(page).toHaveURL(/account/, {
      timeout: 30000
    });

    // ---------- Logout ----------
    // Aguarda a exibição do menu do usuário para iniciar o
    // processo de encerramento da sessão.
    const menuUsuario = page.locator('[data-test="nav-menu"]');

    await expect(menuUsuario).toBeVisible({
      timeout: 30000
    });

    // Abre o menu do usuário.
    await menuUsuario.click();

    // Aguarda a disponibilidade da opção de logout.
    const botaoLogout = page.locator('[data-test="nav-sign-out"]');

    await expect(botaoLogout).toBeVisible({
      timeout: 30000
    });

    // Encerra a sessão do usuário.
    await botaoLogout.click();

    // ---------- Validações ----------
    // Confirma que o usuário foi redirecionado para a tela de login.
    await expect(
      page.getByRole('heading', { name: 'Login' })
    ).toBeVisible({
      timeout: 30000
    });

    // Valida que a URL corresponde à página de autenticação.
    await expect(page).toHaveURL(/auth\/login/, {
      timeout: 30000
    });

  });

});
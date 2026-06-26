import { test, expect } from '@playwright/test';

import { login } from '../../../helpers/login.js';

////////////////////////////////////////////////////////////
// CT003 - Deve realizar login com credenciais válidas
//
// Objetivo:
// Validar que um usuário com credenciais válidas consegue
// autenticar-se com sucesso e acessar sua área da conta.
//
// Fluxo:
// 1. Executa o fluxo de login utilizando credenciais válidas
// 2. Aguarda o carregamento da área autenticada
// 3. Valida o redirecionamento para a página da conta
////////////////////////////////////////////////////////////

test.describe('Login', () => {

  test('CT003 @smoke @regression @login @critical - Deve realizar login com credenciais válidas', async ({ page }) => {
  

    // ---------- Execução ----------
    // Realiza a autenticação utilizando o helper compartilhado
    // da suíte de testes.
    await login(page);

    // ---------- Validações ----------
    // Confirma que a área da conta foi carregada após a
    // autenticação bem-sucedida.
    await expect(
      page.getByText('Here you can manage your')
    ).toBeVisible({
      timeout: 30000
    });

    // Valida que o usuário foi redirecionado para a página
    // da conta após o login.
    await expect(page).toHaveURL(/account/, {
      timeout: 30000
    });

  });

});
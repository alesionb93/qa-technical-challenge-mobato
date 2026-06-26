import { test, expect } from '@playwright/test';

import { createUser } from '../../../helpers/userFactory.js';
import { register } from '../../../helpers/register.js';
import { login } from '../../../helpers/login.js';

////////////////////////////////////////////////////////////
// CT005 - Deve cadastrar um novo usuário e realizar login
// com sucesso
//
// Objetivo:
// Validar que um novo usuário pode ser cadastrado e,
// posteriormente, autenticar-se com sucesso na aplicação.
//
// Fluxo:
// 1. Gera os dados de um novo usuário
// 2. Realiza o cadastro utilizando os dados gerados
// 3. Efetua o login com o usuário recém-cadastrado
// 4. Valida o acesso à área autenticada
////////////////////////////////////////////////////////////

test.describe('Cadastro de Usuário', () => {

test('CT005 @regression @signup @critical - Deve cadastrar um novo usuário e realizar login com sucesso', async ({ page }) => {
  
    // ---------- Preparação ----------
    // Gera um usuário com dados válidos para garantir a
    // execução independente do teste.
    const user = createUser();

    // ---------- Cadastro ----------
    // Realiza o cadastro do novo usuário utilizando os
    // dados gerados durante a preparação.
    await register(page, user);

    // ---------- Autenticação ----------
    // Efetua o login com o usuário recém-cadastrado.
    await login(page);

    // ---------- Validações ----------
    // Confirma que o usuário acessou a área autenticada.
    await expect(
      page.getByText('Here you can manage your')
    ).toBeVisible({
      timeout: 30000
    });

    // Valida que o usuário foi direcionado para a página da conta.
    await expect(page).toHaveURL(/account/, {
      timeout: 30000
    });

  });

});
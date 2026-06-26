import { test, expect } from '@playwright/test';

import { createUser } from '../../../helpers/testDataFactory.js';
import { registerUser } from '../../../helpers/api.js';
import { login } from '../../../helpers/login.js';

////////////////////////////////////////////////////////////
// CT005.1 - Deve cadastrar um novo usuário via API e
// realizar login pela interface
//
// Objetivo:
// Validar que um usuário criado via API consegue realizar
// login com sucesso através da interface.
//
// Fluxo:
// 1. Gera um novo usuário
// 2. Cria o usuário via API
// 3. Realiza login pela UI
// 4. Valida acesso à área autenticada
////////////////////////////////////////////////////////////

test.describe('Cadastro via API', () => {

  test(
    'CT005.1 @smoke @regression @api @signup @critical - Deve cadastrar um novo usuário via API e realizar login',
    async ({ page, request }) => {

      // ==========================
      // Preparação
      // ==========================

      const user = createUser();

      // ==========================
      // Setup via API
      // ==========================

      await registerUser(
        request,
        user
      );

      // ==========================
      // Login pela UI
      // ==========================

      await login(
        page,
        user.email,
        user.password
      );

      // ==========================
      // Validações
      // ==========================

      await expect(
        page.getByText('Here you can manage your')
      ).toBeVisible({
        timeout: 30000
      });

      await expect(page).toHaveURL(
        /account/,
        {
          timeout: 30000
        }
      );

    }

  );

});
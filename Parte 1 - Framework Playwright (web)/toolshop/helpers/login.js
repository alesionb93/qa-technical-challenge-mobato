import { expect } from '@playwright/test';

import {
  getUser,
  hasUser,
  deleteUser
} from './auth.js';

import { createUser } from './userFactory.js';
import { register } from './register.js';

const BASE_URL = 'https://practicesoftwaretesting.com';

export async function login(page) {

  let user;

  if (hasUser()) {

    user = getUser();

  } else {

    console.log('ℹ️ Nenhum usuário encontrado. Criando novo usuário...');

    user = createUser();

    await register(page, user);

  }

  async function performLogin(currentUser) {

    await page.goto(BASE_URL, {
      waitUntil: 'networkidle'
    });

    await page.locator('[data-test="nav-sign-in"]').click();

    await expect(
      page.locator('[data-test="email"]')
    ).toBeVisible();

    await page
      .locator('[data-test="email"]')
      .fill(currentUser.email);

    await page
      .locator('[data-test="password"]')
      .fill(currentUser.password);

    const loginButton =
      page.locator('[data-test="login-submit"]');

    await expect(loginButton).toBeEnabled();

    try {

      await Promise.all([

        page.waitForURL(/account/, {
          timeout: 15000
        }),

        loginButton.click()

      ]);

    } catch {

      return false;

    }

    await expect(page).toHaveURL(/account/, {
      timeout: 15000
    });

    await expect(
      page.locator('[data-test="nav-home"]')
    ).toBeVisible({
      timeout: 15000
    });

    console.log(`✅ Login realizado com ${currentUser.email}`);

    return true;

  }

  // Primeira tentativa

  let success =
    await performLogin(user);

  if (success) {

    return user;

  }

  console.log('⚠️ Usuário expirado. Criando novo usuário...');

  deleteUser();

  user = createUser();

  await register(page, user);

  // Segunda tentativa

  success =
    await performLogin(user);

  if (!success) {

    throw new Error(
      'Não foi possível realizar login após criar um novo usuário.'
    );

  }

  console.log(`✅ Novo usuário criado: ${user.email}`);

  return user;

}
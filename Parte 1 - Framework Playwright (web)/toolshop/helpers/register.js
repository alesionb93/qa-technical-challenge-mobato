import { expect } from '@playwright/test';

import { saveUser } from './auth.js';

const BASE_URL = 'https://practicesoftwaretesting.com';

export async function register(page, user) {

  await page.goto(BASE_URL, {
    waitUntil: 'networkidle'
  });

  // Acessa tela de cadastro
  await page.locator('[data-test="nav-sign-in"]').click();
  await page.locator('[data-test="register-link"]').click();

  // Aguarda formulário carregar
  await expect(
    page.locator('[data-test="first-name"]')
  ).toBeVisible({
    timeout: 30000
  });

  // Dados pessoais
  await page.locator('[data-test="first-name"]').fill(user.firstName);
  await page.locator('[data-test="last-name"]').fill(user.lastName);
  await page.locator('[data-test="dob"]').fill(user.birthDate);

  // Endereço
  await page.locator('[data-test="country"]').selectOption(user.country);

  await page.locator('[data-test="postal_code"]').fill(user.postalCode);
  await page.locator('[data-test="house_number"]').fill(user.houseNumber);
  await page.locator('[data-test="street"]').fill(user.street);
  await page.locator('[data-test="city"]').fill(user.city);
  await page.locator('[data-test="state"]').fill(user.state);

  // Contato
  await page.locator('[data-test="phone"]').fill(user.phone);

  // Credenciais
  await page.locator('[data-test="email"]').fill(user.email);
  await page.locator('[data-test="password"]').fill(user.password);

  // Aguarda botão habilitado
  const registerButton = page.locator('[data-test="register-submit"]');

  await expect(registerButton).toBeEnabled({
    timeout: 30000
  });

  // Realiza cadastro
  await Promise.all([
    page.waitForURL('**/auth/login', {
      timeout: 30000
    }),
    registerButton.click()
  ]);

  // Aguarda retorno para login
  await expect(
    page.getByRole('heading', {
      name: 'Login'
    })
  ).toBeVisible({
    timeout: 30000
  });

  // Persiste usuário criado
  saveUser(user);

  console.log(`✅ Usuário criado: ${user.email}`);

  return user;

}
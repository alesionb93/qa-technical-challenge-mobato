import { expect } from '@playwright/test';
import { saveUser } from './auth.js';

export async function register(page, user) {

  await page.goto('https://practicesoftwaretesting.com/', {
    waitUntil: 'networkidle'
  });

  await page.locator('[data-test="nav-sign-in"]').click();

  await page.locator('[data-test="register-link"]').click();

  await page.locator('[data-test="first-name"]').fill(user.firstName);

  await page.locator('[data-test="last-name"]').fill(user.lastName);

  await page.locator('[data-test="dob"]').fill(user.birthDate);

  await page.locator('[data-test="country"]').selectOption(user.country);

  await page.locator('[data-test="postal_code"]').fill(user.postalCode);

  await page.locator('[data-test="house_number"]').fill(user.houseNumber);

  await page.locator('[data-test="street"]').fill('Rua Teste');

  await page.locator('[data-test="city"]').fill('Florianópolis');

  await page.locator('[data-test="state"]').fill('Santa Catarina');

  await page.locator('[data-test="phone"]').fill(user.phone);

  await page.locator('[data-test="email"]').fill(user.email);

  await page.locator('[data-test="password"]').fill(user.password);

  const registerButton =
    page.locator('[data-test="register-submit"]');

  await expect(registerButton).toBeEnabled();

  await Promise.all([
    page.waitForURL('**/auth/login', {
      timeout: 30000
    }),
    registerButton.click()
  ]);

  saveUser(user);

}
import { expect } from '@playwright/test';

/**
 * Cria um usuário via API
 */
export async function registerUser(request, user) {

  const response = await request.post(
    'https://api.practicesoftwaretesting.com/users/register',
    {
      data: {
        first_name: user.firstName,
        last_name: user.lastName,
        email: user.email,
        password: user.password
      }
    }
  );

  console.log('\n========== REGISTER USER ==========');
  console.log('Status:', response.status());
  console.log('OK:', response.ok());
  console.log('Body enviado:');
  console.log({
    first_name: user.firstName,
    last_name: user.lastName,
    email: user.email,
    password: user.password
  });

  const body = await response.text();

  console.log('Resposta da API:');
  console.log(body);
  console.log('===================================\n');

  expect(response.ok()).toBeTruthy();

  return body ? JSON.parse(body) : {};

}

/**
 * Realiza login via API
 */
export async function loginApi(request, email, password) {

  const response = await request.post(
    'https://api.practicesoftwaretesting.com/users/login',
    {
      data: {
        email,
        password
      }
    }
  );

  console.log('\n========== LOGIN API ==========');
  console.log('Status:', response.status());

  const body = await response.text();

  console.log(body);
  console.log('===============================\n');

  expect(response.ok()).toBeTruthy();

  return body ? JSON.parse(body) : {};

}

/**
 * Recupera os dados do usuário autenticado
 */
export async function getCurrentUser(request, token) {

  const response = await request.get(
    'https://api.practicesoftwaretesting.com/users/me',
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  console.log('\n========== GET CURRENT USER ==========');
  console.log('Status:', response.status());

  const body = await response.text();

  console.log(body);
  console.log('======================================\n');

  expect(response.ok()).toBeTruthy();

  return body ? JSON.parse(body) : {};

}

/**
 * Remove um usuário
 */
export async function deleteUser(request, userId, token) {

  const response = await request.delete(
    `https://api.practicesoftwaretesting.com/users/${userId}`,
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  console.log('\n========== DELETE USER ==========');
  console.log('Status:', response.status());

  const body = await response.text();

  console.log(body);
  console.log('=================================\n');

  expect(response.ok()).toBeTruthy();

}
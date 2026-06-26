////////////////////////////////////////////////////////////
// Factory responsável por gerar dados de teste dinâmicos.
//
// Objetivo:
// - Evitar dados fixos na suíte
// - Permitir execução em paralelo
// - Facilitar criação de usuários e meios de pagamento
////////////////////////////////////////////////////////////

/**
 * Gera uma senha forte e aleatória.
 */
function createPassword() {

  const upper = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  const lower = 'abcdefghijkmnopqrstuvwxyz';
  const numbers = '23456789';
  const special = '@$!%*?&';
  const all = upper + lower + numbers + special;

  let password = '';

  // garante complexidade mínima
  password += upper[Math.floor(Math.random() * upper.length)];
  password += lower[Math.floor(Math.random() * lower.length)];
  password += numbers[Math.floor(Math.random() * numbers.length)];
  password += special[Math.floor(Math.random() * special.length)];

  while (password.length < 16) {

    password += all.charAt(
      Math.floor(Math.random() * all.length)
    );

  }

  // embaralha os caracteres
  return password
    .split('')
    .sort(() => Math.random() - 0.5)
    .join('');

}

/**
 * Cria um usuário único para testes.
 */
export function createUser() {

  const random = Date.now();

  return {
    firstName: 'Alesio',
    lastName: 'Barreiro',
    email: `qa_${random}@gmail.com`,
    password: createPassword()
  };

}

/**
 * Gera dados válidos para pagamento com cartão.
 */
export function createCreditCard() {

  const random = Math.floor(
    Math.random() * 9000
  ) + 1000;

  return {
    number: `4111-1111-1111-${random}`,
    expiration: '12/2035',
    cvv: String(
      Math.floor(100 + Math.random() * 900)
    ),
    holder: 'ALESIO N BARREIRO'
  };

}

/**
 * Gera dados para pagamento via transferência bancária.
 */
export function createBankTransfer() {

  return {
    bankName: 'Nu Bank',
    accountName: 'ALESIO N BARREIRO',
    accountNumber: String(
      Math.floor(
        1000000000 +
        Math.random() * 9000000000
      )
    )
  };

}

/**
 * Gera um Gift Card aleatório contendo
 * exatamente 16 caracteres alfanuméricos.
 */
export function createGiftCard() {

  const chars =
    'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

  let number = '';

  for (let i = 0; i < 16; i++) {

    number += chars.charAt(
      Math.floor(Math.random() * chars.length)
    );

  }

  return {
    number,
    validationCode: String(
      Math.floor(
        1000 + Math.random() * 9000
      )
    )
  };

}
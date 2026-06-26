export function createUser() {

  const timestamp = Date.now();

  return {

    firstName: 'QA',

    lastName: `test${timestamp}`,

    birthDate: '1993-06-13',

    country: 'BR',

    postalCode: '88054600',

    houseNumber: String(
      Math.floor(Math.random() * 9000) + 1000
    ),

    street: 'Rua Teste',

    city: 'Florianópolis',

    state: 'Santa Catarina',

    phone: `4899${Math.floor(
      1000000 + Math.random() * 9000000
    )}`,

    email: `qa_${timestamp}@gmail.com`,

    password: 'Aranjiex22@@'

  };

}
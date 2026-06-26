const nomes = [
  "ALESIO N BARREIRO",
  "CARLOS SILVA",
  "JOAO PEDRO",
  "MARIA OLIVEIRA",
  "ANA SOUZA",
  "LUCAS MARTINS",
  "FERNANDA LIMA"
];

const cartoes = [
  "4111111111111111",
  "5555555555554444",
  "4000056655665556",
  "5105105105105100"
];

// Seleciona um cartão aleatório
const numeroCartao = cartoes[Math.floor(Math.random() * cartoes.length)];

// Gera mês entre 01 e 12
const mes = String(Math.floor(Math.random() * 12) + 1).padStart(2, "0");

// Gera ano entre 2026 e 2031
const ano = String(26 + Math.floor(Math.random() * 6));

// Gera CVV de 3 dígitos
const cvv = String(Math.floor(Math.random() * 900) + 100);

// Nome do cartão
output.nomeCartao = nomes[Math.floor(Math.random() * nomes.length)];

// Dados utilizados para preenchimento
output.numeroCartao = numeroCartao;
output.validade = `${mes}${ano}`;
output.cvv = cvv;

// Dados utilizados para validação na tela de Review
output.numeroCartaoFormatado = numeroCartao.match(/.{1,4}/g).join(" ");
output.validadeFormatada = `${mes}/${ano}`;
output.reviewExp = `Exp: ${mes}/${ano}`;
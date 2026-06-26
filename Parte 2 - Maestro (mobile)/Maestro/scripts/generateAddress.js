const nomes = [
  "Alesio Barreiro",
  "Carlos Silva",
  "Joao Pedro",
  "Maria Oliveira",
  "Ana Souza",
  "Lucas Martins",
  "Fernanda Lima"
];

const ruas = [
  "Rua das Flores, 120",
  "Av. Brasil, 845",
  "Rua Tertuliano Brito Xavier, 2189",
  "Rua XV de Novembro, 455",
  "Av. Beira Mar Norte, 1500",
  "Rua Bocaiuva, 980"
];

const cidades = [
  { cidade: "Florianopolis", estado: "SC", cep: "88054600" },
  { cidade: "Sao Paulo", estado: "SP", cep: "01310100" },
  { cidade: "Curitiba", estado: "PR", cep: "80010000" },
  { cidade: "Porto Alegre", estado: "RS", cep: "90010000" },
  { cidade: "Belo Horizonte", estado: "MG", cep: "30110000" }
];

const nome = nomes[Math.floor(Math.random() * nomes.length)];
const rua = ruas[Math.floor(Math.random() * ruas.length)];
const local = cidades[Math.floor(Math.random() * cidades.length)];

output.nome = nome;
output.rua = rua;
output.cidade = local.cidade;
output.estado = local.estado;
output.cep = local.cep;
output.pais = "Brasil";
# 🌐 Teste Técnico QA Sênior - Mobato Tecnologia

**Candidato:** Alesio Barreiro

Automação da **Parte 1 (Web)** do desafio técnico utilizando **Playwright Framework** sobre a aplicação **Practice Software Testing (Toolshop)**.

---

# 📋 Objetivo

O objetivo deste projeto foi construir uma suíte de automação priorizando arquitetura, organização, reutilização de código e facilidade de manutenção, seguindo as boas práticas esperadas para um projeto real de QA.

Mais do que automatizar alguns fluxos, a proposta foi desenvolver um pequeno framework preparado para evolução, permitindo a inclusão de novos cenários sem aumentar significativamente a complexidade da manutenção.

---

# 🛠 Tecnologias utilizadas

* Playwright
* JavaScript
* Node.js
* REST API
* HTML Report

---

# 📁 Estrutura do projeto

```text
PLAYWRIGHT/
│
├── helpers/
│   ├── api.js
│   ├── auth.js
│   ├── cart.js
│   ├── login.js
│   ├── navigation.js
│   ├── register.js
│   ├── testDataFactory.js
│   └── userFactory.js
│
├── fixtures/
│   └── currentUser.json
│
├── specs/
│   ├── 01_login/
│   ├── 02_cadastro_de_usuario/
│   ├── 03_carrinho/
│   └── 04_checkout/
│
├── playwright.config.js
│
├── package.json
│
└── README.md
```

---

# ✅ Cobertura da suíte

## Login

| ID    | Cenário                       |
| ----- | ----------------------------- |
| CT001 | Campos obrigatórios           |
| CT002 | Credenciais inválidas         |
| CT003 | Login com credenciais válidas |
| CT004 | Login e Logout                |

---

## Cadastro

| ID      | Cenário                                |
| ------- | -------------------------------------- |
| CT005   | Cadastro via Interface                 |
| CT005.1 | Cadastro via API + Login via Interface |

---

## Carrinho

| ID    | Cenário                       |
| ----- | ----------------------------- |
| CT006 | Adicionar produto ao carrinho |
| CT007 | Alterar quantidade do produto |
| CT008 | Adicionar múltiplos produtos  |
| CT009 | Remover produto               |
| CT010 | Limpar carrinho               |

---

## Checkout

| ID    | Cenário                                    |
| ----- | ------------------------------------------ |
| CT011 | Checkout utilizando Cartão de Crédito      |
| CT012 | Checkout utilizando Gift Card              |

---

# 🏗 Arquitetura

A suíte foi construída priorizando reutilização, desacoplamento e facilidade de manutenção.

As funcionalidades compartilhadas entre diversos cenários foram centralizadas em **Helpers**, evitando duplicação de código e reduzindo o esforço de manutenção.

## Helpers reutilizados

* Login
* Cadastro
* Navegação
* Carrinho
* API
* Auth

Além disso, foi criada uma camada responsável pela geração dinâmica dos dados de teste através de Factories.

Essa abordagem reduz duplicação, melhora a legibilidade e facilita a evolução da suíte.

---

# 🎲 Estratégia de dados

Os testes utilizam **dados dinâmicos** para evitar dependência de informações fixas.

Foi desenvolvida uma Factory responsável pela geração automática dos dados utilizados durante as execuções.

## Usuários

Geração automática de:

* Nome
* Sobrenome
* Email único
* Senha forte

---

## Cartão de Crédito

Geração automática de:

* Número do cartão
* CVV
* Titular
* Validade

---

## Gift Card

Geração automática de:

* Código alfanumérico com 16 caracteres
* Código de validação

Além da geração dos dados, os mesmos valores são utilizados durante o preenchimento dos formulários, garantindo independência entre execuções.

---

# 🌐 Setup via API

Foi implementado um cenário utilizando a API REST da aplicação para preparação do ambiente antes da execução da interface.

Nesse fluxo, o usuário é criado diretamente através da API utilizando o endpoint:

```http
POST /users/register
```

Após a criação do usuário, o login é realizado pela Interface Web para validar que o cadastro foi efetuado corretamente.

Essa abordagem reduz o tempo de execução do teste, elimina dependência da interface para preparação dos dados e aproxima a automação de um cenário encontrado em projetos reais.

---

# ♻️ Reutilização

Ao invés de repetir comandos entre diversos cenários, as funcionalidades comuns foram centralizadas em Helpers reutilizáveis.

Exemplos:

* Login
* Cadastro
* Navegação
* Carrinho
* API
* Factory de Dados

Essa estratégia reduz duplicação e facilita futuras manutenções.

---

# 🧪 Independência dos testes

Todos os cenários foram desenvolvidos para serem independentes.

Cada execução:

* cria seus próprios usuários;
* gera seus próprios dados de pagamento;
* utiliza Gift Cards dinâmicos;
* não depende de execuções anteriores.

Dessa forma:

* qualquer teste pode ser executado individualmente;
* não existe dependência entre cenários;
* a suíte está preparada para execução paralela.

---

# 🏷 Organização através de Tags

Os testes foram classificados utilizando Tags do Playwright.

Categorias utilizadas:

* smoke
* regression
* login
* signup
* cart
* checkout
* payment
* api
* critical
* positive
* negative

Exemplo:

```javascript
test(
'CT011 @smoke @checkout @payment @critical ...'
)
```

Isso permite executar subconjuntos específicos da suíte.

Exemplos:

```bash
npx playwright test --grep @smoke
```

```bash
npx playwright test --grep @checkout
```

```bash
npx playwright test --grep @api
```

---

# 📊 Relatórios

A suíte utiliza o relatório HTML nativo do Playwright.

Após a execução:

```bash
npx playwright test
```

O relatório pode ser aberto através do comando:

```bash
npx playwright show-report
```

---

# 🚀 Estratégia contra Flaky Tests

Durante a implementação foram evitadas esperas fixas (`waitForTimeout`) como estratégia principal de sincronização.

Sempre que necessário foram utilizadas sincronizações baseadas no estado da interface através de recursos do próprio Playwright, como:

* Web-first Assertions
* Auto Waiting
* expect().toPass()
* Espera por elementos renderizados
* Espera por carregamento dinâmico dos produtos
* Espera pelo preenchimento automático do endereço

Essa abordagem reduz significativamente a ocorrência de falsos negativos e melhora a estabilidade da suíte.

---

# ▶️ Como executar

## Instalar dependências

```bash
npm install
```

---

## Instalar navegadores

```bash
npx playwright install
```

---

## Executar toda a suíte

```bash
npx playwright test
```

---

## Executar Login

```bash
npx playwright test specs/01_login
```

---

## Executar Cadastro

```bash
npx playwright test specs/02_cadastro_de_usuario
```

---

## Executar Carrinho

```bash
npx playwright test specs/03_carrinho
```

---

## Executar Checkout

```bash
npx playwright test specs/04_checkout
```

---

## Executar Smoke Tests

```bash
npx playwright test --grep @smoke
```

---

## Executar Regressão

```bash
npx playwright test --grep @regression
```

---

## Executar testes de API

```bash
npx playwright test --grep @api
```

---

## Abrir relatório HTML

```bash
npx playwright show-report
```

---

# 💡 Decisões Técnicas

Durante o desenvolvimento da suíte foram adotadas as seguintes decisões:

* Separação dos testes por domínio funcional.
* Reutilização através de Helpers.
* Geração dinâmica de dados utilizando Factories.
* Setup de dados utilizando API REST.
* Organização dos testes através de Tags.
* Relatório HTML nativo do Playwright.
* Uso de Web-first Assertions para reduzir flakiness.
* Estrutura preparada para execução paralela.
* Testes independentes e idempotentes.

---

# 📈 Evolução da suíte

A estrutura foi projetada para permitir expansão futura da automação.

Novos cenários podem ser adicionados reutilizando os Helpers existentes ou criando novos componentes especializados, mantendo a organização e reduzindo duplicação de código.

Essa abordagem favorece escalabilidade, legibilidade e facilidade de manutenção conforme a suíte cresce, permitindo evolução para centenas de testes com baixo custo de manutenção.

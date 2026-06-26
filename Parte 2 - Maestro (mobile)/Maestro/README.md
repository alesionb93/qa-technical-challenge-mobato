# 📱 Teste Técnico QA Sênior - Mobato Tecnologia

**Candidato:** Alesio Barreiro

Automação da **Parte 2 (Mobile)** do desafio técnico utilizando **Maestro Framework** sobre o aplicativo **Sauce Labs My Demo App**.

---

# 📋 Objetivo

O objetivo deste projeto foi construir uma suíte de automação priorizando arquitetura, organização, reutilização de código e facilidade de manutenção, seguindo as boas práticas esperadas para um projeto real de QA.

Mais do que automatizar alguns fluxos, a proposta foi desenvolver uma base preparada para evolução, permitindo a inclusão de novos cenários sem aumentar significativamente a complexidade da manutenção.

---

# 🛠 Tecnologias utilizadas

* Maestro Framework
* JavaScript
* YAML

---

# 📁 Estrutura do projeto

```text
MAESTRO/
│
├── flows/
│   └── login/
│       ├── login_standard.yaml
│       ├── fill_address.yaml
│       └── fill_payment.yaml
│
├── scripts/
│   ├── generateAddress.js
│   └── generatePayment.js
│
├── tests/
│   ├── 01_login/
│   ├── 02_carrinho/
│   └── 03_fechamento_de_pedido/
│
├── reports/
│   └── junit-report.xml
│
└── config.yaml
```

---

# ✅ Cobertura da suíte

## Login

| ID    | Cenário                  |
| ----- | ------------------------ |
| CT001 | Campos obrigatórios      |
| CT002 | Login válido (Usuário 1) |
| CT003 | Login válido (Usuário 2) |
| CT004 | Usuário bloqueado        |

---

## Carrinho

| ID    | Cenário                      |
| ----- | ---------------------------- |
| CT005 | Adicionar produto            |
| CT006 | Alterar quantidade           |
| CT007 | Adicionar múltiplos produtos |
| CT008 | Remover produtos             |
| CT009 | Limpar carrinho              |
| CT010 | Variações de filtro          |

---

## Checkout

| ID    | Cenário                         |
| ----- | ------------------------------- |
| CT011 | Checkout simples                |
| CT012 | Checkout com múltiplos produtos |
| CT013 | Checkout com variações          |

---

# 🏗 Arquitetura

A suíte foi construída priorizando reutilização e baixo acoplamento.

Toda funcionalidade repetitiva foi extraída para **Flows reutilizáveis**, evitando duplicação de código entre os cenários.

## Flows reutilizados

* Login padrão
* Preenchimento do endereço
* Preenchimento do cartão

Todos reutilizados através do comando:

```yaml
runFlow
```

Essa abordagem reduz duplicação, facilita manutenção e melhora a legibilidade dos testes.

---

# 🎲 Estratégia de dados

Os testes utilizam **dados dinâmicos** para evitar dependência de informações fixas.

Foram desenvolvidos dois scripts JavaScript responsáveis pela geração automática de dados.

## generateAddress.js

Gera aleatoriamente:

* Nome
* Endereço
* Cidade
* Estado
* CEP
* País

---

## generatePayment.js

Gera automaticamente:

* Nome do cartão
* Número do cartão
* Validade
* CVV

Além da geração dos dados, os mesmos valores são reaproveitados durante as validações na tela de Review, garantindo consistência entre entrada e validação.

---

# ♻️ Reutilização

Ao invés de repetir comandos entre diversos testes, os fluxos comuns foram centralizados.

Exemplos:

* Login
* Preenchimento do endereço
* Preenchimento do cartão

Isso reduz o custo de manutenção da suíte.

---

# 🧪 Independência dos testes

Todos os cenários são independentes.

Cada teste inicia utilizando:

```yaml
launchApp:
  clearState: true
```

Com isso:

* qualquer cenário pode ser executado individualmente;
* não existe dependência entre testes;
* os testes podem ser executados em qualquer ordem.

---

# 🏷 Organização através de Tags

Os testes foram classificados utilizando Tags do Maestro.

Categorias utilizadas:

* smoke
* regression
* login
* cart
* catalog
* checkout
* positive
* negative
* transactional

Exemplos:

```yaml
tags:
  - smoke
  - checkout
  - transactional
```

Isso permite executar subconjuntos específicos da suíte.

Exemplos:

```bash
maestro test tests --include-tags smoke
```

```bash
maestro test tests --include-tags checkout
```

```bash
maestro test tests --exclude-tags negative
```

---

# 📊 Relatórios

A suíte suporta geração de relatório no padrão **JUnit XML**, compatível com ferramentas de Integração Contínua como:

* Jenkins
* GitHub Actions
* Azure DevOps
* GitLab CI

Geração do relatório:

```bash
maestro test tests --format junit --output reports/junit-report.xml
```

---

# 🚀 Estratégia contra Flaky Tests

Durante a implementação foram evitadas esperas fixas (`sleep` ou `wait`).

Sempre que necessário foi utilizada sincronização baseada em estado da interface através de comandos como:

* `assertVisible`
* `extendedWaitUntil`

Dessa forma os testes prosseguem imediatamente após a condição esperada ser satisfeita, reduzindo o tempo de execução e aumentando a estabilidade da suíte.

---

# ▶️ Como executar

A execução da suíte é controlada através do arquivo **`config.yaml`**, definindo quais módulos devem ser considerados durante a execução.

## Executar Login

No `config.yaml`, mantenha apenas o módulo de Login habilitado:

```yaml
flows:
  # - "**/*.yaml"
  - "01_login/*.yaml"
  # - "02_carrinho/*.yaml"
  # - "03_fechamento_de_pedido/*.yaml"
```

Depois execute:

```bash
maestro test .
```

---

## Executar Carrinho

```yaml
flows:
  # - "**/*.yaml"
  # - "01_login/*.yaml"
  - "02_carrinho/*.yaml"
  # - "03_fechamento_de_pedido/*.yaml"
```

Execute:

```bash
maestro test .
```

---

## Executar Checkout

```yaml
flows:
  # - "**/*.yaml"
  # - "01_login/*.yaml"
  # - "02_carrinho/*.yaml"
  - "03_fechamento_de_pedido/*.yaml"
```

Execute:

```bash
maestro test .
```

---

## Executar Regressão Completa

Para executar todos os testes da suíte, habilite o fluxo recursivo:

```yaml
flows:
  - "**/*.yaml"
  # - "01_login/*.yaml"
  # - "02_carrinho/*.yaml"
  # - "03_fechamento_de_pedido/*.yaml"
```

Execute:

```bash
maestro test .
```

---

## Executar Smoke Tests

Os testes também podem ser executados utilizando as Tags configuradas na suíte:

```bash
maestro test . --include-tags smoke
```

---

## Gerar relatório JUnit

```bash
maestro test . --format junit --output reports/junit-report.xml
```


---

# 💡 Decisões Técnicas

Durante o desenvolvimento da suíte foram adotadas as seguintes decisões:

* Separação dos testes por domínio funcional.
* Reutilização de fluxos através de `runFlow`.
* Geração dinâmica de dados utilizando JavaScript.
* Testes independentes utilizando `clearState`.
* Organização da execução através de Tags.
* Geração de relatórios em formato JUnit.
* Sincronização baseada em estado da interface para reduzir flakiness.
* Estrutura preparada para crescimento da suíte com baixo custo de manutenção.

---

# 📈 Evolução da suíte

A estrutura foi pensada para permitir expansão futura da automação.

Novos cenários podem ser adicionados reutilizando os Flows existentes ou criando novos componentes reutilizáveis, mantendo a organização e reduzindo duplicação de código.

Essa abordagem favorece escalabilidade, legibilidade e facilidade de manutenção conforme a suíte cresce.

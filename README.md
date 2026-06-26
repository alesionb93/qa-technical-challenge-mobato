# 🚀 Teste Técnico QA Sênior - Mobato Tecnologia

**Candidato:** Alesio Barreiro

Este repositório contém a implementação do teste técnico para a vaga de **QA Sênior**, contemplando:

* 🌐 **Parte 1:** Framework Web utilizando **Playwright**
* 📱 **Parte 2:** Automação Mobile utilizando **Maestro**
* 📄 **Parte 3:** Code Review + Refatoração de código
* 📝 Documentação técnica e decisões de arquitetura

---

# 📋 Objetivo

O objetivo desta entrega foi construir uma solução que refletisse a forma como eu estruturaria uma suíte de automação em um ambiente real de desenvolvimento, priorizando:

* Organização
* Reutilização de código
* Escalabilidade
* Robustez contra flaky tests
* Independência entre testes
* Facilidade de manutenção

Mais do que automatizar cenários, a proposta foi desenvolver uma base preparada para evolução.

---

# 🛠 Tecnologias utilizadas

## Web

* Playwright
* JavaScript
* Node.js
* REST API
* HTML Report

## Mobile

* Maestro Framework
* YAML
* JavaScript

---

# 📁 Estrutura do repositório

```text
/
│
├── playwright/
│   ├── helpers/
│   ├── fixtures/
│   ├── specs/
│   ├── playwright.config.js
│   └── README.md
│
├── maestro/
│   ├── flows/
│   ├── scripts/
│   ├── tests/
│   ├── config.yaml
│   └── README.md
│
├── PART_3_CODE_REVIEW.md
│
└── README.md
```

---

# ⚙️ Pré-requisitos

Antes da execução é necessário possuir instalado:

* Node.js 20+
* npm
* Playwright
* Maestro CLI
* Android SDK (para execução Mobile)
* Java (para execução do Maestro)

---

# ▶️ Como executar o Playwright

Entre na pasta do projeto Web.

```bash
cd playwright
```

Instale as dependências.

```bash
npm install
```

Instale os navegadores.

```bash
npx playwright install
```

---

## Executar toda a suíte

```bash
npx playwright test specs --workers=1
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

## Executar testes via API

```bash
npx playwright test --grep @api
```

---

# 📊 Relatório Playwright

Após executar qualquer suíte:

```bash
npx playwright show-report
```

Será aberto o relatório HTML contendo:

* Cenários executados
* Evidências
* Tempo de execução
* Falhas
* Stack Trace

---

# ▶️ Como executar o Maestro

Entre na pasta do projeto Mobile.

```bash
cd maestro
```

A execução é controlada através do arquivo:

```text
config.yaml
```

---

## Executar Login

Configure:

```yaml
flows:
  - "01_login/*.yaml"
```

Execute:

```bash
maestro test .
```

---

## Executar Carrinho

Configure:

```yaml
flows:
  - "02_carrinho/*.yaml"
```

Execute:

```bash
maestro test .
```

---

## Executar Checkout

Configure:

```yaml
flows:
  - "03_fechamento_de_pedido/*.yaml"
```

Execute:

```bash
maestro test .
```

---

## Executar suíte completa

Configure:

```yaml
flows:
  - "**/*.yaml"
```

Execute:

```bash
maestro test .
```

---

## Executar Smoke Tests

```bash
maestro test . --include-tags smoke
```

---

## Executar Regressão

```bash
maestro test . --include-tags regression
```

---

# 📊 Relatório Maestro

Gerar relatório JUnit.

```bash
maestro test . --format junit --output reports/junit-report.xml
```

Compatível com:

* GitHub Actions
* Jenkins
* GitLab CI
* Azure DevOps

---

# 📄 Parte 3 — Code Review

A resolução da Parte 3 encontra-se no arquivo:

```text
PART_3_CODE_REVIEW.md
```

O documento contém:

* Revisão técnica do código fornecido
* Principais problemas encontrados
* Justificativas
* Refatoração proposta
* Boas práticas adotadas

---

# 💡 Principais decisões técnicas

Durante a implementação foram adotadas algumas decisões visando estabilidade e escalabilidade da suíte:

* Helpers reutilizáveis
* Factories para geração dinâmica de dados
* Setup via API
* Tags (Smoke / Regression / API / Checkout...)
* Web-first Assertions
* Auto Waiting
* Sincronização baseada em estado da interface
* Testes independentes
* Dados únicos por execução
* Estrutura preparada para execução paralela

---

# 🤖 Uso de Inteligência Artificial

Conforme permitido no desafio, utilizei Inteligência Artificial como ferramenta de apoio para ganho de produtividade durante o desenvolvimento.

A IA foi utilizada principalmente para:

* Brainstorming de arquitetura
* Sugestões de organização do framework
* Revisão de código
* Apoio na documentação
* Discussão de estratégias para redução de flaky tests

Todas as decisões de implementação, adaptações, validações e ajustes foram realizadas manualmente, garantindo entendimento completo da solução apresentada e capacidade de defender cada escolha técnica durante a apresentação.

---

# 🚀 Escalabilidade

A estrutura foi desenvolvida visando crescimento da suíte, permitindo evolução para centenas de cenários mantendo:

* Baixo acoplamento
* Reutilização
* Facilidade de manutenção
* Execução paralela
* Independência entre testes

---

# 📞 Apresentação

Durante a apresentação serão demonstrados:

* Estrutura do projeto
* Organização dos testes
* Estratégia de dados
* Setup via API
* Execução das suítes
* Relatórios
* Principais decisões técnicas adotadas durante a implementação

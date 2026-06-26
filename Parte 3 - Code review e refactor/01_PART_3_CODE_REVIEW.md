# Parte 3 — Code Review e Refactor

## (a) Revisão técnica

O código apresentado possui diversos problemas de arquitetura, estabilidade e manutenção. Embora possa funcionar em algumas execuções, ele não atende ao padrão esperado para uma suíte de testes automatizados de um projeto real.

### 1. Uso de `waitForTimeout()`

O código utiliza esperas fixas (`waitForTimeout(3000)`, `2000` e `5000`).

**Problema**

* Torna os testes lentos.
* Gera flakiness quando a aplicação demora mais do que o tempo esperado.
* Desperdiça tempo quando a aplicação responde rapidamente.

**Como eu resolveria**

Utilizar Web-first Assertions do Playwright.

Exemplo:

```javascript
await expect(page).toHaveURL(/inventory/);

await expect(
  page.locator('[data-test="shopping-cart"]')
).toBeVisible();
```

Foi exatamente essa estratégia utilizada durante a implementação dos cenários de Checkout, onde elementos dinâmicos passaram a ser sincronizados utilizando `expect()` e `expect().toPass()` ao invés de tempos fixos.

---

### 2. Dependência entre testes

O teste de Checkout depende que o teste "Add to cart" tenha sido executado antes.

**Problema**

Os testes deixam de ser independentes.

Se forem executados isoladamente ou em paralelo, irão falhar.

---

### 3. Uso de variável global (`cartCount`)

```javascript
let cartCount = 0;
```

**Problema**

Estado compartilhado entre testes.

Esse padrão impede execução paralela e torna a suíte imprevisível.

Cada teste deve preparar seus próprios dados.

---

### 4. Ausência de Setup

O cenário de Checkout assume que:

* existe usuário autenticado;
* existe produto no carrinho.

Nada disso é preparado pelo próprio teste.

Em uma suíte robusta cada cenário deve iniciar do zero.

---

### 5. Seletores frágeis

Exemplo:

```javascript
div:nth-child(1) > div > div.pricebar > button
```

Problemas:

* altamente dependente da estrutura HTML;
* quebra facilmente após pequenas alterações de layout.

O ideal é utilizar:

* data-test
* role
* text
* label

nessa ordem de preferência.

---

### 6. XPath

```javascript
'//a[@class="shopping_cart_link"]'
```

XPath aumenta o acoplamento com a estrutura da página.

No Playwright a recomendação é utilizar Locators.

---

### 7. Credenciais fixas

Usuário e senha estão hardcoded.

Em projetos reais as credenciais devem ser carregadas através de variáveis de ambiente ou fixtures.

---

### 8. Dados fixos

```javascript
await page.fill('input[name="firstName"]', 'a');
```

O teste utiliza dados constantes.

Durante o desenvolvimento da suíte foi adotada uma Factory responsável pela geração dinâmica de usuários e meios de pagamento, reduzindo conflitos entre execuções e permitindo paralelismo.

---

### 9. Falta de reutilização

Todo o fluxo está implementado diretamente dentro dos testes.

Em uma suíte maior isso gera muita duplicação.

O ideal é extrair:

* Login Helper
* Cart Helper
* Checkout Helper
* API Helper
* Test Data Factory

---

### 10. Ausência de validações

Após adicionar o produto ao carrinho não existe nenhuma validação confirmando que a operação foi concluída.

Da mesma forma, o Checkout não valida se a compra realmente foi finalizada.

Um teste automatizado deve validar os resultados esperados em cada etapa importante.

---

## (b) Como eu refatoraria

A arquitetura adotada seria semelhante à utilizada durante o desenvolvimento deste desafio.

### Organização

```
helpers/
    login.js
    cart.js
    checkout.js
    navigation.js
    api.js
    testDataFactory.js

specs/
    login/
    cart/
    checkout/
```

### Estratégia

* Cada teste deve ser independente.
* Preparar seus próprios dados.
* Não compartilhar estado.
* Utilizar dados dinâmicos.
* Utilizar Setup via API sempre que possível.
* Eliminar esperas fixas.
* Utilizar Web-first Assertions.
* Executar em paralelo.
* Utilizar Tags (`@smoke`, `@regression`, etc.).
* Gerar relatório HTML.

### Exemplo de fluxo

```text
Login Helper
        ↓
Adicionar Produto Helper
        ↓
Validação do Carrinho
        ↓
Checkout Helper
        ↓
Pagamento
        ↓
Validação Final
```

### Tratamento de flakiness

Durante este desafio foram encontrados problemas reais relacionados a renderização da interface e carregamento assíncrono de dados, como o preenchimento automático do endereço durante o Checkout.

Ao invés de utilizar `waitForTimeout`, a solução adotada foi sincronizar os testes com o estado real da aplicação utilizando:

* Web-first Assertions;
* `expect().toPass()` para operações assíncronas;
* espera por elementos renderizados;
* espera pelo preenchimento automático dos campos;
* validação da habilitação dos botões antes da interação.

Essa abordagem torna a suíte significativamente mais estável e reduz falsos negativos, mantendo o tempo de execução menor do que soluções baseadas em esperas fixas.

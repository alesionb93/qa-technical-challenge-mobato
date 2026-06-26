# 🐞 Levantamento de Bugs Encontrados

## 📌 Observação

Embora a proposta desta atividade não fosse a identificação de bugs, fiz questão de documentar alguns dos problemas encontrados durante a execução dos testes.

O objetivo é demonstrar meu padrão de documentação, a forma como estruturo evidências e descrevo cenários de reprodução, facilitando a análise e a reprodução dos problemas pela equipe de desenvolvimento.

Os bugs abaixo representam apenas uma pequena amostra dos comportamentos observados durante a avaliação da aplicação.

---

# 📝 Bug 01 - Crash ao selecionar o produto "Sauce Labs Backpack (Green)"

## 🐞 Problema

Ao selecionar o produto **"Sauce Labs Backpack (Green)" (R$ 29,99)** no catálogo, o aplicativo é encerrado inesperadamente.

A análise do Logcat indica que o encerramento ocorre devido a uma **NullPointerException**, causada por uma tentativa de acessar um objeto `Integer` nulo durante o processamento do clique no produto.

O crash impede a continuidade da navegação e interrompe o fluxo de utilização do aplicativo.

## 🔄 Passos para reprodução

1. Abrir o aplicativo.
2. Acessar o catálogo de produtos.
3. Selecionar o produto **"Sauce Labs Backpack (Green)" (R$ 29,99)**.
4. Observar o comportamento da aplicação.

## ✅ Resultado esperado

**Dado que** o usuário esteja no catálogo de produtos;

**Quando** selecionar o produto **"Sauce Labs Backpack (Green)"**;

**Então** o sistema deve abrir os detalhes do produto ou executar a ação correspondente, sem encerrar inesperadamente o aplicativo.

## 📎 Evidência

**Vídeo:**

https://drive.google.com/file/d/1TxX2cf6e3sWlgFdl_dRwud2JWON_8v1q/view?usp=sharing

**Logcat**

```text
FATAL EXCEPTION: main

Process: com.saucelabs.mydemoapp.android

java.lang.NullPointerException:
Attempt to invoke virtual method 'int java.lang.Integer.intValue()'
on a null object reference

at com.saucelabs.mydemoapp.android.view.fragments.ProductCatalogFragment(ProductCatalogFragment.java:156)
at com.saucelabs.mydemoapp.android.view.adapters.ProductsAdapter$1.onClick(ProductsAdapter.java:57)
```

---

# 📝 Bug 02 - Quantidade adicionada ao carrinho é 10, mesmo com quantidade selecionada igual a 1

## 🐞 Problema

Ao adicionar o produto **"Sauce Labs Bolt T-Shirt"** ao carrinho, o sistema adiciona **10 unidades**, mesmo que a quantidade selecionada na tela seja **1**.

Esse comportamento resulta em uma quantidade incorreta no carrinho, comprometendo o fluxo de compra e o cálculo dos itens adicionados.

## 🔄 Passos para reprodução

1. Efetuar login com as seguintes credenciais:

   * **Username:** `bod@example.com`
   * **Password:** `10203040`
2. Alterar a ordenação dos produtos para **"Price - Ascending"**.
3. Selecionar o produto **"Sauce Labs Bolt T-Shirt"**.
4. Observar que a quantidade exibida é **1**.
5. Clicar em **Add to cart**.
6. Verificar que foram adicionadas **10 unidades** ao carrinho.

## ✅ Resultado esperado

**Dado que** a quantidade selecionada para o produto seja **1**;

**Quando** o usuário clicar em **Add to cart**;

**Então** o sistema deve adicionar **apenas uma unidade** do produto ao carrinho.

## 📎 Evidência

https://drive.google.com/file/d/1xTsiIr4wJY6CsuXpJ3c_wRHnlBUHN156/view?usp=sharing

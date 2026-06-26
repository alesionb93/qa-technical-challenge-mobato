# Arquitetura e Decisões Técnicas

## Arquitetura

Optei por organizar a automação separando responsabilidades entre Helpers, Factories e Specs.

Os Helpers concentram funcionalidades reutilizáveis, como Login, Cadastro, Navegação, Carrinho e integração com a API. Dessa forma foi possível reduzir duplicação de código e facilitar futuras manutenções.

As Factories ficaram responsáveis pela geração de dados dinâmicos (usuários, cartões de crédito, Gift Cards e transferências bancárias), garantindo independência entre execuções.

Os cenários foram organizados por domínio funcional (Login, Cadastro, Carrinho e Checkout), facilitando a navegação e evolução da suíte.

---

## Trade-offs

Durante a implementação optei por utilizar Helpers ao invés de um modelo completo baseado em Page Objects.

Para uma suíte desse tamanho, essa abordagem manteve o código simples, legível e com baixo custo de manutenção.

Caso a aplicação evoluísse para centenas de telas, migraria gradualmente para uma arquitetura baseada em Components/Page Objects.

No Maestro utilizei subflows para evitar duplicação de comandos e facilitar o reaproveitamento entre os cenários.

---

## Estratégia de dados de teste

Todos os dados utilizados durante os testes são gerados dinamicamente.

Usuários recebem e-mails únicos utilizando timestamp.

Cartões de crédito possuem número e CVV gerados automaticamente.

Transferências bancárias utilizam números de conta aleatórios.

Gift Cards possuem códigos alfanuméricos de 16 caracteres gerados em tempo de execução.

Também foi implementado um cenário utilizando Setup via API, onde o usuário é criado diretamente através da API REST antes da execução da interface.

Essa estratégia reduz dependências da UI e acelera a execução dos testes.

---

## Isolamento dos testes

Cada cenário prepara seus próprios dados.

Não existe compartilhamento de estado entre testes.

Os cenários podem ser executados individualmente ou em paralelo sem dependência de execuções anteriores.

Essa abordagem reduz efeitos colaterais e melhora a estabilidade da suíte.

---

## Estratégia contra Flaky Tests

Durante o desenvolvimento foram encontrados cenários com carregamento assíncrono, renderização lenta de produtos e preenchimento automático de endereço.

Ao invés de utilizar esperas fixas (`waitForTimeout`), foram adotadas estratégias baseadas no estado da aplicação utilizando:

* Web-first Assertions;
* Auto Waiting do Playwright;
* `expect().toPass()` para operações assíncronas;
* sincronização pelo carregamento de elementos;
* espera pela habilitação de botões antes das interações.

Essa abordagem reduziu significativamente os falsos negativos durante a execução da suíte.

No Maestro, procurei aproveitar a sincronização nativa da ferramenta, evitando esperas explícitas sempre que possível.

---

## Escalabilidade

Para uma suíte com aproximadamente 500 testes, manteria a mesma arquitetura, ampliando a separação entre responsabilidades.

Os testes seriam organizados por domínio funcional e reutilizariam Components, Helpers e Factories.

A execução seria distribuída em paralelo, separando Smoke, Regressão e API em pipelines independentes.

Dados continuariam sendo gerados dinamicamente para evitar conflitos entre execuções paralelas.

Essa estratégia permite aumentar o volume de testes mantendo baixo tempo de execução, alta reutilização de código e facilidade de manutenção.

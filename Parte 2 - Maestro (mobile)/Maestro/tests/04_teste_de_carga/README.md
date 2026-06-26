# Teste de Estabilidade (Flaky Test)

Este diretório contém um script em PowerShell utilizado para executar um mesmo teste do Maestro diversas vezes consecutivas, permitindo identificar falhas intermitentes (flaky tests) e medir a estabilidade da automação.

## Objetivo

Executar um fluxo do Maestro repetidamente e apresentar um resumo simples contendo:

* Quantidade de execuções realizadas;
* Quantidade de sucessos;
* Quantidade de falhas;
* Resultado individual de cada execução.

A saída é reduzida para facilitar a visualização, exibindo apenas o status de cada execução.

Exemplo:

```text
✅ Execução 1 : PASSOU
✅ Execução 2 : PASSOU
❌ Execução 3 : FALHOU
...
===============================
Execuções : 100
✅ Passou : 99
❌ Falhou: 1
===============================
```

---

# Pré-requisitos

* PowerShell
* Maestro CLI instalado
* Dispositivo Android conectado (ou emulador em execução)
* Arquivo `.yaml` do teste disponível

---

# Como utilizar

## 1. Navegue até a pasta onde está localizado o teste

Exemplo:

```powershell
cd tests/04_teste_de_carga
```

---

## 2. Altere o nome do arquivo do teste

No script, substitua o arquivo desejado:

```powershell
maestro test "014_[TRANSACIONAL]_concluindo_pedido.yaml"
```

Caso queira executar outro fluxo, basta alterar o nome do arquivo.

Exemplo:

```powershell
maestro test "001_login.yaml"
```

---

## 3. Defina a quantidade de execuções

A linha abaixo controla quantas vezes o teste será executado:

```powershell
1..100 | ForEach-Object {
```

Exemplos:

```powershell
1..10
```

Executa 10 vezes.

```powershell
1..50
```

Executa 50 vezes.

```powershell
1..500
```

Executa 500 vezes.

---

## Script

```powershell
$passou = 0
$falhou = 0

1..100 | ForEach-Object {

    maestro test "014_[TRANSACIONAL]_concluindo_pedido.yaml" *> $null

    if ($LASTEXITCODE -eq 0) {
        $passou++
        Write-Host "✅ Execução $_ : PASSOU" -ForegroundColor Green
    }
    else {
        $falhou++
        Write-Host "❌ Execução $_ : FALHOU" -ForegroundColor Red
    }
}

Write-Host ""
Write-Host "===============================" -ForegroundColor Cyan
Write-Host "Execuções : 100"
Write-Host "✅ Passou : $passou" -ForegroundColor Green
Write-Host "❌ Falhou: $falhou" -ForegroundColor Red
Write-Host "===============================" -ForegroundColor Cyan
```

---

# Como interpretar os resultados

* **100% de sucesso** indica que o teste executou sem falhas durante todas as execuções.
* **Falhas ocasionais** podem indicar instabilidade na automação (flaky test) ou comportamento inconsistente da aplicação.
* Recomenda-se investigar qualquer falha antes de considerar o teste estável para execução em pipelines de CI/CD.

---

# Observações

* O operador `*> $null` oculta toda a saída detalhada do Maestro, exibindo apenas o resultado de cada execução.
* O script utiliza o código de retorno (`$LASTEXITCODE`) para determinar se a execução foi concluída com sucesso ou falhou.
* A quantidade de execuções pode ser ajustada conforme a necessidade do teste de estabilidade.

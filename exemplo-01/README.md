# Exemplo 01 — Previsão de valores de venda utilizando uma rede neural

Neste exemplo, temos uma base de dados contendo vendas realizadas ao longo do ano. Nosso objetivo é treinar uma rede neural para estimar o valor de uma venda considerando três características do cliente e da transação:

- Faixa etária do cliente.
- Sexo do cliente.
- Trimestre em que a venda foi realizada.

A partir dessas informações, a rede neural deverá aprender padrões presentes nos dados históricos e utilizá-los para estimar o valor de uma nova venda.

## 1. Classificação dos dados

Antes de iniciar o treinamento, precisamos transformar os dados originais em informações que a rede neural consiga interpretar.

Para isso, iremos categorizar os registros de acordo com os seguintes critérios.

### Classificação por idade do cliente

A idade do cliente será agrupada em três categorias:

- **junior:** clientes com menos de 30 anos.
- **pleno:** clientes entre 30 e 50 anos, inclusive.
- **senior:** clientes com mais de 50 anos.

### Classificação por sexo do cliente

O sexo do cliente será representado por duas categorias:

- **masculino**
- **feminino**

### Classificação por data da venda

A data da venda será agrupada de acordo com o trimestre do ano:

- **trimestre_1:** janeiro, fevereiro e março.
- **trimestre_2:** abril, maio e junho.
- **trimestre_3:** julho, agosto e setembro.
- **trimestre_4:** outubro, novembro e dezembro.

Essas classificações permitem transformar informações como idade, sexo e data em um conjunto de características padronizadas.

## 2. Transformação dos dados em entradas da rede neural

Para representar as categorias, utilizaremos uma técnica conhecida como *One-Hot Encoding*.

Essa técnica consiste em representar cada categoria por um valor binário:

- `1`: indica que o registro pertence à categoria.
- `0`: indica que o registro não pertence à categoria.

Dessa forma, cada registro será convertido em um objeto contendo nove entradas.

Por exemplo, considere o primeiro registro do arquivo `database.csv`:

```text
1|Henrique Almeida|2000-03-23|F|2026-05-06|293.56
```

Esse registro possui as seguintes características:

- Nascimento: `2000-03-23`.
- Sexo: feminino.
- Data da venda: `2026-05-06`.
- Valor da venda: R$ 293,56.

Considerando o ano de referência de 2026, o cliente possui 26 anos. Portanto, pertence à categoria `junior`.

A venda foi realizada em maio, que pertence ao segundo trimestre do ano.

Após a classificação, o registro será convertido para o seguinte objeto:

```javascript
{
    junior: 1,
    pleno: 0,
    senior: 0,

    masculino: 0,
    feminino: 1,

    trimestre_1: 0,
    trimestre_2: 1,
    trimestre_3: 0,
    trimestre_4: 0
}
```

Observe que cada característica possui uma entrada própria. As categorias às quais o registro pertence recebem o valor `1`, enquanto as demais recebem `0`.

Esse objeto representa as **entradas (inputs)** da rede neural.

## 3. Normalização do valor de venda

Além das características de entrada, precisamos informar à rede neural qual foi o valor da venda correspondente ao registro.

Como os valores da base de dados variam entre R$ 1,00 e R$ 1.000,00, iremos normalizá-los para uma escala entre `0` e `1`.

Para isso, basta dividir o valor original por `1000`.

A fórmula utilizada é:

\[
valor_{normalizado} = \frac{valor_{original}}{1000}
\]

Por exemplo, para uma venda de R$ 293,56:

\[
\frac{293,56}{1000} = 0,29356
\]

O resultado será representado pelo seguinte objeto:

```javascript
{
    valor: 0.29356
}
```

Esse objeto representa a **saída esperada (output)** da rede neural durante o treinamento.

A normalização mantém a proporção entre os valores e facilita o aprendizado, pois a rede passa a trabalhar com números em uma escala menor.

## 4. Estrutura da rede neural

Neste exemplo, a rede neural será configurada com a seguinte estrutura:

```javascript
const redeNeural = new NeuralNetwork({
    inputSize: 9,
    outputSize: 1,
    hiddenLayers: [3],
    activation: "sigmoid"
});
```

A configuração define:

- **inputSize: 9** — a rede recebe nove entradas, correspondentes às categorias de idade, sexo e trimestre.
- **outputSize: 1** — a rede produz uma única saída, correspondente ao valor estimado da venda.
- **hiddenLayers: [3]** — a rede possui uma camada oculta com três neurônios.
- **activation: "sigmoid"** — utiliza a função de ativação Sigmoid, que produz valores entre `0` e `1`.

Podemos representar sua estrutura da seguinte maneira:

```text
                 ENTRADAS
             (9 características)
                     |
                     v
             CAMADA OCULTA
               (3 neurônios)
                     |
                     v
                  SAÍDA
             (1 valor estimado)
```

Portanto, a rede neural possui nove entradas e uma saída, aprendendo a relacionar as características de cada registro com o respectivo valor de venda.

## 5. Treinamento da rede neural

Após transformar todos os registros do arquivo `database.csv`, teremos uma coleção de exemplos de treinamento.

Cada exemplo será composto por:

- `input`: as nove características do registro.
- `output`: o valor de venda normalizado.

Durante o treinamento, a rede neural irá comparar suas previsões com os valores esperados e ajustar seus parâmetros para reduzir o erro.

O treinamento é realizado utilizando a seguinte configuração:

```javascript
redeNeural.train(treinamento, {
    iterations: 20000,
    errorThresh: 0.005,
    log: true,
    logPeriod: 1000
});
```

Essa configuração determina:

- **iterations: 20000** — o número máximo de iterações de treinamento.
- **errorThresh: 0.005** — o limite de erro desejado para interromper o treinamento antecipadamente.
- **log: true** — habilita a exibição de informações do treinamento.
- **logPeriod: 1000** — exibe essas informações a cada mil iterações.

Ao final do treinamento, a rede neural estará apta a receber novas combinações de características e produzir uma estimativa de valor.

## 6. Realizando previsões

Depois de treinada, podemos utilizar a rede neural para estimar o valor de venda de diferentes categorias de clientes.

Por exemplo, podemos fornecer as características de um cliente junior, do sexo feminino, cuja venda ocorre no segundo trimestre:

```javascript
const input = {
    junior: 1,
    pleno: 0,
    senior: 0,

    masculino: 0,
    feminino: 1,

    trimestre_1: 0,
    trimestre_2: 1,
    trimestre_3: 0,
    trimestre_4: 0
};
```

A rede neural recebe essas nove entradas e retorna uma estimativa normalizada:

```javascript
const output = redeNeural.run(input);
```

Supondo que o resultado seja:

```javascript
{
    valor: 0.52754
}
```

Para recuperar o valor em reais, basta multiplicar a saída por `1000`:

\[
valor_{estimado} = 0,52754 \times 1000
\]

Resultado:

```text
R$ 527,54
```

O código percorre todas as combinações possíveis entre as três faixas etárias, os dois sexos e os quatro trimestres, totalizando:

\[
3 \times 2 \times 4 = 24
\]

combinações.

Para cada combinação, a rede neural realiza uma previsão, e os resultados são armazenados no arquivo `respostas.json`.

## Conclusão

Neste exemplo, utilizamos uma rede neural para aprender a relação entre características categóricas de clientes e os valores de vendas registrados historicamente.

O processo consiste em:

1. Classificar os dados em categorias.
2. Transformar as categorias em entradas binárias.
3. Normalizar os valores de venda.
4. Treinar a rede neural com os registros históricos.
5. Utilizar a rede treinada para estimar valores de novas combinações.

É importante destacar que a rede neural não memoriza necessariamente cada registro. Ela ajusta seus parâmetros para identificar padrões nos exemplos apresentados durante o treinamento.

As previsões representam estimativas baseadas nos dados disponíveis e não garantem que uma venda futura terá exatamente o valor previsto.
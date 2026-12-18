# Aprendizado de uma rede neural utilizando Pedra, Papel e Tesoura

Neste exemplo, iremos criar uma rede neural capaz de jogar Pedra, Papel e Tesoura contra o usuário.

Aqui iremos realizar o treinamento durante a própria execução do programa.

A ideia é que a rede neural receba a jogada do usuário, produza uma resposta e, em seguida, seja treinada com a jogada que deveria ter realizado para vencer.

Dessa forma, iremos explorar o conceito de aprendizado incremental, no qual a rede neural recebe novos exemplos de treinamento ao longo de sua execução.

## 1. Estrutura da rede neural

Inicialmente, precisamos definir a estrutura da rede neural:

```javascript
const redeNeural = new NeuralNetwork({
    inputSize: 3,
    outputSize: 3,
    hiddenLayers: [3],
    activation: "sigmoid",
});
```

A configuração define:

- **inputSize: 3** — a rede recebe três entradas, correspondentes às jogadas Pedra, Papel e Tesoura.
- **outputSize: 3** — a rede produz três saídas, uma para cada jogada possível.
- **hiddenLayers: [3]** — a rede possui uma camada oculta com três neurônios.
- **activation: "sigmoid"** — utiliza a função de ativação Sigmoid, que produz valores entre `0` e `1`.

Podemos representar sua estrutura da seguinte maneira:

```text
             ENTRADAS
        Pedra | Papel | Tesoura
                 |
                 v
          CAMADA OCULTA
            3 neurônios
                 |
                 v
              SAÍDAS
        Pedra | Papel | Tesoura
```

A rede neural recebe uma jogada do usuário e produz três valores, que representam as respostas possíveis.

## 2. Representação das jogadas

Para que a rede neural consiga interpretar as jogadas, iremos utilizar uma representação binária semelhante à técnica One-Hot Encoding.

Cada jogada será representada por um objeto contendo três propriedades:

- `pedra`
- `papel`
- `tesoura`

A propriedade correspondente à jogada escolhida recebe o valor `1`, enquanto as demais recebem `0`.

Por exemplo, se o usuário escolher Pedra, teremos:

```javascript
{
    pedra: 1,
    papel: 0,
    tesoura: 0
}
```

Se o usuário escolher Papel:

```javascript
{
    pedra: 0,
    papel: 1,
    tesoura: 0
}
```

E se escolher Tesoura:

```javascript
{
    pedra: 0,
    papel: 0,
    tesoura: 1
}
```

Essa representação será utilizada tanto como entrada da rede neural quanto para identificar as jogadas durante o treinamento.

## 3. Treinamento de inicialização

Antes de iniciar o jogo, realizamos um treinamento inicial:

```javascript
redeNeural.train([
    {
        input: {
            pedra: 0,
            papel: 0,
            tesoura: 0
        },
        output: {
            pedra: 0,
            papel: 0,
            tesoura: 0
        }
    }
]);
```

Esse treinamento fornece um exemplo inicial à rede neural, permitindo inicializar seus parâmetros.

Entretanto, esse exemplo não representa uma estratégia válida de jogo, pois não existe uma jogada associada à entrada ou à saída.

Portanto, a rede neural ainda não sabe jogar corretamente.

## 4. Recebendo a jogada do usuário

O programa utiliza o módulo `readline` para receber informações diretamente pelo terminal.

```javascript
rl.question(
    "Escolha sua jogada (0 = pedra, 1 = papel, 2 = tesoura): ",
    (jogada) => {
        // ...
    }
);
```

O usuário poderá escolher:

- `0`: Pedra.
- `1`: Papel.
- `2`: Tesoura.

Antes de continuar, o programa verifica se a jogada informada é válida.

Caso o usuário informe um valor diferente de `0`, `1` ou `2`, o programa exibe uma mensagem de erro e solicita uma nova jogada.

Após a validação, a escolha do usuário será convertida para o formato binário utilizado pela rede neural.

## 5. Realizando uma previsão

Após receber a jogada do usuário, o programa executa:

```javascript
const resposta = redeNeural.run(input);
```

A rede neural recebe a jogada do usuário como entrada e retorna três valores, um para cada possível resposta.

Por exemplo, supondo que o usuário tenha escolhido Pedra, a rede neural poderia retornar:

```javascript
{
    pedra: 0.15,
    papel: 0.72,
    tesoura: 0.31
}
```

Nesse exemplo, o maior valor corresponde à saída `papel`.

O programa então utiliza a seguinte instrução para identificar a saída de maior valor:

```javascript
const escolha = Object.keys(resposta).reduce(
    (a, b) => resposta[a] > resposta[b] ? a : b
);
```

O resultado seria:

```text
A rede neural escolheu: papel
```

Como Papel vence Pedra, essa seria a resposta correta para a jogada do usuário.

É importante destacar que os valores produzidos pela rede neural não representam necessariamente probabilidades reais. Eles são valores de ativação utilizados para comparar as saídas.

## 6. Treinamento durante o jogo

Após realizar a previsão, o programa constrói um novo exemplo de treinamento:

```javascript
const output = {
    pedra: jogada === "2" ? 1 : 0,
    papel: jogada === "0" ? 1 : 0,
    tesoura: jogada === "1" ? 1 : 0
};
```

Esse objeto representa a jogada que deveria ser realizada pela rede neural para vencer o usuário.

A lógica utilizada é:

| Jogada do usuário | Resposta correta da rede neural |
|---|---|
| Pedra | Papel |
| Papel | Tesoura |
| Tesoura | Pedra |

Por exemplo, se o usuário escolher Pedra, o programa irá gerar:

```javascript
{
    pedra: 0,
    papel: 1,
    tesoura: 0
}
```

Em seguida, a rede neural será treinada com esse novo exemplo:

```javascript
redeNeural.train([
    {
        input,
        output
    }
]);
```

Nesse momento, a rede neural ajusta seus parâmetros para aproximar sua saída do resultado esperado.

A intenção é que, ao receber novamente a mesma entrada, ela tenha maior tendência a produzir a resposta correta.

## 7. Aprendizado contínuo

O programa utiliza uma chamada recursiva para solicitar novas jogadas:

```javascript
jogar();
```

Dessa forma, o fluxo de execução será:

```text
          INÍCIO DO JOGO
                |
                v
      Usuário escolhe jogada
                |
                v
       Converter para input
                |
                v
      Rede neural faz previsão
                |
                v
       Exibir resposta da IA
                |
                v
     Gerar resposta esperada
                |
                v
       Treinar rede neural
                |
                v
      Solicitar nova jogada
                |
                +----> REPETIR
```

A cada rodada, um novo exemplo é apresentado à rede neural.

Esse processo permite que os parâmetros da rede sejam atualizados durante a execução, sem a necessidade de carregar uma base de dados completa previamente preparada.

## Conclusão

Neste exemplo, implementamos uma rede neural que recebe uma jogada do usuário, produz uma resposta e é treinada continuamente com exemplos gerados durante o jogo.

O objetivo é demonstrar como uma rede neural pode ser treinada de forma incremental, utilizando os resultados de cada interação.

Entretanto, existe uma limitação importante: o treinamento atual ensina diretamente qual jogada vence a escolha do usuário, mas não garante que a rede neural desenvolverá uma estratégia perfeita.

Além disso, a rede neural não recebe informações sobre o histórico das jogadas. Ela considera apenas a jogada atual do usuário.

Portanto, este exemplo deve ser entendido como uma demonstração didática de treinamento e atualização de uma rede neural, e não como uma implementação completa de uma inteligência artificial capaz de dominar o jogo.
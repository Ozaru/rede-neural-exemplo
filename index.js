import { NeuralNetwork } from "brain.js";
import readline from "readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Criação da rede neural
const redeNeural = new NeuralNetwork({
    inputSize: 3, // Número de entradas (Pedra, Papel, Tesoura)
    outputSize: 3, // Número de saídas (Pedra, Papel, Tesoura)
    hiddenLayers: [3], // Número de camadas ocultas
    activation: "sigmoid", // Função de ativação
});

// Treinamento de inicialização da rede neural
redeNeural.train([{ input: { pedra: 0, papel: 0, tesoura: 0 }, output: { pedra: 0, papel: 0, tesoura: 0 } }]);

jogar();

function jogar() {
    rl.question("Escolha sua jogada (0 = pedra, 1 = papel, 2 = tesoura): ", (jogada) => {
        
        // Validação da jogada do usuário
        if (jogada !== "0" && jogada !== "1" && jogada !== "2") {
            console.log("Jogada inválida. Tente novamente.");
            jogar();
            return;
        }
        
        // Converte a jogada do usuário em um formato que a rede neural possa entender
        const input = { pedra: jogada === "0" ? 1 : 0, papel: jogada === "1" ? 1 : 0, tesoura: jogada === "2" ? 1 : 0 };
        
        // A rede neural faz uma previsão com base na jogada do usuário
        // se a rede neural não tiver sido treinada com essa jogada, ela retornará valores aleatórios
        const resposta = redeNeural.run(input);
        console.log("Saída da rede neural:", resposta);
        
        // Escolhe a jogada com maior probabilidade
        const escolha = Object.keys(resposta).reduce((a, b) => (resposta[a] > resposta[b] ? a : b));
        console.log("A rede neural escolheu:", escolha);
        
        // Após a jogada, treinamos a rede neural com a resposta correta para que ela aprenda a jogar melhor na próxima vez
        const output = { pedra: jogada === "2" ? 1 : 0, papel: jogada === "0" ? 1 : 0, tesoura: jogada === "1" ? 1 : 0 };
        redeNeural.train([{ input, output }]);
        
        // jogar novamente
        jogar();

    });
}
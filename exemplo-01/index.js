import fs from 'fs';
import { NeuralNetwork } from 'brain.js';

executar();

function executar() {
    const redeNeural = carregarRedeNeural();
    const respostas = [];
    ['junior', 'pleno', 'senior'].forEach(idade => {
        ['masculino', 'feminino'].forEach(sexo => {
            ['trimestre_1', 'trimestre_2', 'trimestre_3', 'trimestre_4'].forEach(trimestre => {
                const input = {
                    junior: idade === 'junior' ? 1 : 0,
                    pleno: idade === 'pleno' ? 1 : 0,
                    senior: idade === 'senior' ? 1 : 0,
                    masculino: sexo === 'masculino' ? 1 : 0,
                    feminino: sexo === 'feminino' ? 1 : 0,
                    trimestre_1: trimestre === 'trimestre_1' ? 1 : 0,
                    trimestre_2: trimestre === 'trimestre_2' ? 1 : 0,
                    trimestre_3: trimestre === 'trimestre_3' ? 1 : 0,
                    trimestre_4: trimestre === 'trimestre_4' ? 1 : 0
                };
                const output = redeNeural.run(input);
                respostas.push({
                    idade,
                    sexo,
                    trimestre,
                    valor: new Number((output.valor * 1000).toFixed(2)).valueOf()
                });
            });
        });
    });
    fs.writeFileSync('./exemplo-01/respostas.json', JSON.stringify(respostas, null, 2), 'utf8');
}

function carregarRedeNeural() {
    const dados = carregarDados();
    const treinamento = dados.map(normalizar);
    const redeNeural = new NeuralNetwork({
        inputSize: 9, // Número de entradas (junior, pleno, senior, masculino, feminino, trimestre_1, trimestre_2, trimestre_3, trimestre_4)
        outputSize: 1, // Número de saídas (valor)
        hiddenLayers: [3], // Número de camadas ocultas
        activation: "sigmoid", // Função de ativação
    });
    redeNeural.train(treinamento, {
        iterations: 20000,
        errorThresh: 0.005,
        log: true,
        logPeriod: 1000
    });
    console.log("Rede neural treinada com sucesso!");
    return redeNeural;
}

function carregarDados() {
    const texto = fs.readFileSync('./exemplo-01/database.csv', 'utf8');
    const linhas = texto.split('\n');
    linhas.pop();
    const header = linhas.shift().split('|');
    const dados = []
    linhas.forEach(linha => {
        const valores = linha.split('|');
        const item = {};
        header.forEach((coluna, i) => {
            item[coluna] = valores[i];
        });
        dados.push(item);
    });
    return dados;
}

function normalizar(item) {
    const { nascimento, sexo, data, valor } = item;
    const input = {
        ...normalizarNascimento(nascimento),
        ...normalizarSexo(sexo),
        ...normalizarData(data)
    };
    const output = { valor: new Number((parseFloat(valor) / 1000).toFixed(5)).valueOf() };
    return { input, output };
}

function normalizarNascimento(nascimento) {
    const idade = new Date().getFullYear() - new Date(nascimento).getFullYear();
    return {
        junior: idade < 30 ? 1 : 0,
        pleno: idade >= 30 && idade <= 50 ? 1 : 0,
        senior: idade > 50 ? 1 : 0
    }
}

function normalizarSexo(sexo) {
    return {
        masculino: sexo === 'M' ? 1 : 0,
        feminino: sexo === 'F' ? 1 : 0
    };
}

function normalizarData(data) {
    const mes = new Date(data).getMonth() + 1;
    return {
        trimestre_1: mes >= 1 && mes <= 3 ? 1 : 0,
        trimestre_2: mes >= 4 && mes <= 6 ? 1 : 0,
        trimestre_3: mes >= 7 && mes <= 9 ? 1 : 0,
        trimestre_4: mes >= 10 && mes <= 12 ? 1 : 0
    };
}
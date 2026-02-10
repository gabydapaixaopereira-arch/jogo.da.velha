const casas = document.querySelectorAll(".casa");
const mensagem = document.getElementById("mensagem");
const botao = document.getElementById("reiniciar");

let jogador = "X";
let jogoAtivo = true;

const combinacoes = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

casas.forEach((casa, index) => {
    casa.addEventListener("click", () => {
        if (casa.textContent !== "" || !jogoAtivo) return;

        casa.textContent = jogador;

        if (verificarVitoria()) {
            mensagem.textContent = `Jogador ${jogador} venceu!`;
            jogoAtivo = false;
            return;
        }

        if (verificarEmpate()) {
            mensagem.textContent = "Empate!";
            jogoAtivo = false;
            return;
        }

        jogador = jogador === "X" ? "O" : "X";
    });
});

function verificarVitoria() {
    return combinacoes.some(comb => {
        return comb.every(i => casas[i].textContent === jogador);
    });
}

function verificarEmpate() {
    return [...casas].every(casa => casa.textContent !== "");
}

botao.addEventListener("click", () => {
    casas.forEach(casa => casa.textContent = "");
    jogador = "X";
    jogoAtivo = true;
    mensagem.textContent = "Vez do jogador X";
});

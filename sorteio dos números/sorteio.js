
// VARIÁVEIS DO JOGO

let numeroSecreto;
let quantidadeTentativas = 0;
let jogoAtivo = true;


// FUNÇÃO PARA SORTEAR UM NÚMERO DE 1 A 100

function sortearNumero() {
    return Math.floor(Math.random() * 100) + 1;
}


// FUNÇÃO PARA VERIFICAR O PALPITE

function verificarPalpite() {

    // Verifica se o jogo ainda está ativo
    if (!jogoAtivo) {
        return;
    }

    // Pega o número digitado pelo jogador
    let palpite = Number(document.getElementById("palpite").value);

    let mensagem = document.getElementById("mensagem");

    // Verifica se o campo está vazio ou fora do intervalo
    if (!Number.isInteger(palpite) || palpite < 1 || palpite > 100) {
        mensagem.textContent = "Digite um número inteiro entre 1 e 100!";
        return;
    }

    // Aumenta a quantidade de tentativas
    quantidadeTentativas++;

    document.getElementById("tentativas").textContent = quantidadeTentativas;

    // Verifica se o jogador acertou
    if (palpite === numeroSecreto) {

        if (quantidadeTentativas <= 3) {
            mensagem.textContent = "🏆 Incrível! Você acertou muito rápido!";
        } else {
            mensagem.textContent = "🎉 Parabéns! Você acertou o número secreto!";
        }

        jogoAtivo = false;

    }

    // Verifica se o palpite é menor
    else if (palpite < numeroSecreto) {

        mensagem.textContent = "O número secreto é MAIOR!";

    }

    // Se não for maior nem igual, é menor
    else {

        mensagem.textContent = "O número secreto é MENOR!";

    }

    // Verifica se chegou ao limite de tentativas
    if (quantidadeTentativas >= 10 && jogoAtivo) {

        mensagem.textContent = "😢 Você perdeu! O número era " + numeroSecreto;

        jogoAtivo = false;

    }

}


// FUNÇÃO PARA REINICIAR O JOGO

function reiniciarJogo() {

    numeroSecreto = sortearNumero();

    quantidadeTentativas = 0;

    jogoAtivo = true;

    document.getElementById("tentativas").textContent = 0;

    document.getElementById("mensagem").textContent =
        "Nova partida! Tente adivinhar o número.";

    document.getElementById("palpite").value = "";

}


// INICIA O JOGO AUTOMATICAMENTE

reiniciarJogo();

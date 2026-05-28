let listaNumerosSorteados = [];
let numeroLimite = 10
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1
//Titulo do jogo
//let titulo = document.querySelector('h1');
//titulo.innerHTML = 'Jogo do número secreto';

//Paragrafo do jogo
//let paragrafoTexto = document.querySelector('p');
//paragrafoTexto.innerHTML = 'Escolha um número entre 1 e 10';
exibirMensagemInicial();

//Economizando "LETs" com funções
function exibirTextoNaTela(tag, texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate: 1.2});
}

function exibirMensagemInicial() {
exibirTextoNaTela('h1', 'Jogo do Número Secreto');
exibirTextoNaTela('p', 'Escolha um número entre 1 e 10');

}

//Função de gerar numero aleatorio
function gerarNumeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let quantidadeElementosLista = listaNumerosSorteados.length;
    if (quantidadeElementosLista == numeroLimite) {
        listaNumerosSorteados = [];
    }

    if (listaNumerosSorteados.includes(numeroEscolhido)) {
        return gerarNumeroAleatorio();
}
else {
    listaNumerosSorteados.push(numeroEscolhido);
    console.log(listaNumerosSorteados)
    return numeroEscolhido;
}
};         

//Função limpar chute
function limparChute() {
      chute = document.querySelector('input') ;
    chute.value = "";
};

//Função botão chutar
function verificarChute() {
let chute = document.querySelector('input').value;

if (chute == numeroSecreto) 
    {exibirTextoNaTela('h1', 'Acertou!');
        let textoTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemTentativa = `Você descobriu o número secreto com ${tentativas} ${textoTentativa}.`
        exibirTextoNaTela('p',mensagemTentativa);
        document.getElementById('reiniciar').removeAttribute('disabled'); 
} else {
    if (chute > numeroSecreto) {
        exibirTextoNaTela('p', `O número secreto é menor que ${chute}`);
    }
    else {
        exibirTextoNaTela('p', `O número secreto é maior que ${chute}`);
    }
    tentativas++
    limparChute();
}
};

//Função botão novo jogo
function novoJogo() {    
    numeroSecreto = gerarNumeroAleatorio();
    limparChute();
    tentativas = 1;
    exibirMensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled', true);
}



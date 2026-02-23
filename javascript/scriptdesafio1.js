

function criar() {
    const mensagem = document.getElementById('mensagem-de-criacao');
    const senha1 = document.getElementById('criar-senha').value;

    if (senha1.lenght >= 8) {
        mensagem.innerText = "Sua senha foi aceita, agora repita a senha";
        mensagem.style.color = "black";
    } else {
        mensagem.innerText = "Sua senha não foi aceita, no mínimo 8 caracteres"
        mensagem.style.color = "red"
    }
}

function confirmar() {
    const senha2 = document.getElementById('repita-senha').value;
    const mensagemConfirmacao = document.getElementById('mensagem-de-confirmacao');

    if (senha1 == senha2) {
        mensagemConfirmacao.innerText = "Senha Criada com sucesso!"
        mensagemConfirmacao.style.color = "green"
    } else {
        mensagemConfirmacao.innerText = "Senha errada, verifique sua senha!"
        mensagemConfirmacao.style.color = "red"
    }
}
document.getElementById('meuBotao').addEventListener('click', function() {
    var mensagem = document.getElementById('mensagem');
    if (mensagem.classList.contains('oculto')) {
        mensagem.classList.remove('oculto');
        this.innerText = "Ocultar mensagem";
    } else {
        mensagem.classList.add('oculto');
        this.innerText = "Clique aqui para interagir";
    }
});
// cria referência ao form e aos elementos h3 e h4 (resposta)
const frm = document.querySelector("form");
const resp1 = document.querySelector("h3");
const resp2 = document.querySelector("h4");

// cria um "ouvinte" de evento, acionado quando o botão submit for clicado
frm.addEventListener("submit", (e) => {
    const titulo = frm.inTitulo.value           // obtém o título digitado no form
    const duracao = frm.inDuracao.value          // obtém a duração digitada no form

    const horas = Math.floor(duracao / 60)      // arredonda para baixo a divisão da duração por 60
    const minutos = duracao % 60                // obtém o resto da divisão da duração por 60

    resp1.innerText = titulo                                        // exibe o título do filme
    resp2.innerText = `${horas} hora(s) e ${minutos} minuto(s)`     // exibe a duração do filme em horas e minutos
    e.preventDefault();                                             // evita envio do form
})
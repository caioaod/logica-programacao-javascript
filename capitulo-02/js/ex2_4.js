// cria referência ao form e ao elemento h3 (onde será exibida a resposta)
const frm = document.querySelector("form");
const resp = document.querySelector("h3");

// cria um "ouvinte" de evento, acionado quando o botão submit for clicado
frm.addEventListener("submit", (e) => {
    const quilo = Number(frm.inQuilo.value);     // obtém o valor digitado no form e converte para número
    const consumo = Number(frm.inConsumo.value); // obtém o valor digitado no form e converte para número

    const valor = (quilo / 1000) * consumo;                   // calcula o valor a ser pago (converte quilos para gramas e multiplica pelo consumo)
    resp.innerText = `Valor a pagar R$: ${valor.toFixed(2)}`; // exibe o valor a pagar 

    e.preventDefault();                                       // evita envio do form
})
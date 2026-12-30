// cria referência ao form e aos elementos de resposta (pelo seu id)
const frm = document.querySelector("form");
const resp1 = document.querySelector("#outResp1");
const resp2 = document.querySelector("#outResp2");
const resp3 = document.querySelector("#outResp3");

// cria um "ouvinte" de evento, acionado quando o botão submit for clicado
frm.addEventListener("submit", (e) => {
    const veiculo = frm.inVeiculo.value;      // obtém o veículo digitado no form
    const preco = Number(frm.inPreco.value);  // obtém o preço digitado no form e converte para número

    const entrada = preco * 0.50;       // calcula o valor da entrada (50% do preço)
    const parcela = entrada / 12;       // calcula o valor da parcela (entrada dividida por 12)

    resp1.innerText = `Promoção: ${veiculo}`;                    // exibe o veículo
    resp2.innerText = `Entrada de R$: ${entrada.toFixed(2)}`;    // exibe o valor da entrada com duas casas decimais
    resp3.innerText = `+ 12x de R$: ${parcela.toFixed(2)}`;      // exibe o valor da parcela com duas casas decimais
    e.preventDefault();                                          // evita envio do form
})
       
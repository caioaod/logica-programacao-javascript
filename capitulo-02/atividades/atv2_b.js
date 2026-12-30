const frm = document.querySelector("form");
const resp1 = document.querySelector("#outResp1");

frm.addEventListener("submit", (e) => {
    const valor15 = Number(frm.inValor.value)
    const tempo = Number(frm.inTempo.value)

    const valorTotal = valor15 * Math.ceil(tempo / 15);

    resp1.innerText = `Valor a Pagar R$: ${valorTotal.toFixed(2)}`;

    e.preventDefault();
})
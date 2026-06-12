alert("ola javaScript");

console.log("olá java script no console");

// entrada
const valorJantar = prompt("valor do jantar R$: ");

// processamento
const valorGarcom = Number (valorJantar) * 0.10;
const valorTotal = Number (valorJantar) + valorGarcom;

// saida
alert ("valor total R$: " + valorTotal)
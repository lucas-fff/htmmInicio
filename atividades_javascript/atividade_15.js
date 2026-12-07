// 15. Desconto em uma compra
const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
rl.question("Valor total da compra (R$): ", valorTxt => rl.question("Quantidade de itens: ", qtdTxt => {
  const valor = Number(valorTxt), qtd = Number(qtdTxt);
  if (valor < 0 || !Number.isFinite(valor) || !Number.isInteger(qtd) || qtd < 0) console.log("Dados inválidos.");
  else {
    const desconto = valor > 100 || qtd > 5;
    const final = desconto ? valor*0.9 : valor;
    console.log(desconto ? "Desconto de 10% aplicado." : "Sem desconto.");
    console.log("Valor final: R$", final.toFixed(2));
  }
  rl.close();
}));

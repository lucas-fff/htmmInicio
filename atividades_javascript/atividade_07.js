// 7. Número por extenso de 1 a 20
const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const extenso = ["", "um", "dois", "três", "quatro", "cinco", "seis", "sete", "oito", "nove", "dez",
  "onze", "doze", "treze", "quatorze", "quinze", "dezesseis", "dezessete", "dezoito", "dezenove", "vinte"];
rl.question("Digite um número de 1 a 20: ", entrada => {
  const n = Number(entrada);
  console.log(Number.isInteger(n) && n >= 1 && n <= 20 ? extenso[n] : "Número fora do intervalo.");
  rl.close();
});

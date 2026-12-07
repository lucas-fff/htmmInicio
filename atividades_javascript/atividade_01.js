// 1. Par ou ímpar
const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
rl.question("Digite um número inteiro: ", (entrada) => {
  const numero = Number(entrada);
  if (!Number.isInteger(numero)) console.log("Digite um número inteiro válido.");
  else console.log(numero % 2 === 0 ? "Par" : "Ímpar");
  rl.close();
});

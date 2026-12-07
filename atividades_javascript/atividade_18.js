// 18. Ler dez números e imprimir nos dois sentidos
const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
rl.question("Digite dez números inteiros separados por espaço: ", entrada => {
  const vetor = entrada.trim().split(/\s+/).map(Number);
  if (vetor.length !== 10 || vetor.some(n => !Number.isInteger(n))) console.log("Informe exatamente dez números inteiros.");
  else {
    console.log("Ordem original:", vetor);
    console.log("Ordem inversa:", [...vetor].reverse());
  }
  rl.close();
});

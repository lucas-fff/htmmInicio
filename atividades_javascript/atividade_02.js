// 2. Maior de três números
const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
rl.question("Digite três números separados por espaço: ", (entrada) => {
  const valores = entrada.trim().split(/\s+/).map(Number);
  if (valores.length !== 3 || valores.some(Number.isNaN)) console.log("Entrada inválida.");
  else console.log("Maior número:", Math.max(...valores));
  rl.close();
});

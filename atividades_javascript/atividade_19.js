// 19. Criar segundo vetor em ordem inversa
const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
rl.question("Digite dez elementos separados por espaço: ", entrada => {
  const original = entrada.trim().split(/\s+/).map(Number);
  if (original.length !== 10 || original.some(Number.isNaN)) console.log("Informe dez números válidos.");
  else {
    const inverso = [...original].reverse();
    console.log("Vetor original:", original);
    console.log("Vetor inverso:", inverso);
  }
  rl.close();
});

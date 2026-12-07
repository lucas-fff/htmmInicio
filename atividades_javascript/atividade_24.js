// 24. Verificar se dois vetores possuem conteúdo igual
function vetoresIguais(a,b) {
  return a.length === b.length && a.every((valor,indice)=>valor === b[indice]);
}
const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
rl.question("Digite os elementos do primeiro vetor: ", e1 => rl.question("Digite os elementos do segundo vetor: ", e2 => {
  const a = e1.trim().split(/\s+/).map(Number), b = e2.trim().split(/\s+/).map(Number);
  if ([...a,...b].some(Number.isNaN)) console.log("Use apenas números.");
  else console.log(vetoresIguais(a,b) ? "Os vetores possuem conteúdo igual." : "Os vetores são diferentes.");
  rl.close();
}));

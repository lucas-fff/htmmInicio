// 22. Diferença, soma e multiplicação de dois vetores
const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
rl.question("Digite 20 números do primeiro vetor: ", e1 => rl.question("Digite 20 números do segundo vetor: ", e2 => {
  const a = e1.trim().split(/\s+/).map(Number), b = e2.trim().split(/\s+/).map(Number);
  if (a.length!==20 || b.length!==20 || [...a,...b].some(Number.isNaN)) console.log("Cada vetor deve conter exatamente 20 números válidos.");
  else {
    console.log("Diferença (A - B):", a.map((v,i)=>v-b[i]));
    console.log("Soma:", a.map((v,i)=>v+b[i]));
    console.log("Multiplicação:", a.map((v,i)=>v*b[i]));
  }
  rl.close();
}));

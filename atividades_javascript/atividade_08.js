// 8. Média de cinco números
const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
rl.question("Digite cinco números separados por espaço: ", entrada => {
  const nums = entrada.trim().split(/\s+/).map(Number);
  if (nums.length !== 5 || nums.some(Number.isNaN)) console.log("Informe exatamente cinco números válidos.");
  else console.log("Média:", nums.reduce((s,n)=>s+n,0)/5);
  rl.close();
});

// 23. Pares crescentes e ímpares decrescentes
const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
rl.question("Digite números inteiros separados por espaço: ", entrada => {
  const nums = entrada.trim().split(/\s+/).map(Number);
  if (!nums.length || nums.some(n => !Number.isInteger(n))) console.log("Informe números inteiros válidos.");
  else {
    const pares = nums.filter(n=>n%2===0).sort((a,b)=>a-b);
    const impares = nums.filter(n=>n%2!==0).sort((a,b)=>b-a);
    console.log("Resultado:", [...pares,...impares]);
  }
  rl.close();
});

// 16. Validar e classificar triângulo
const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
rl.question("Digite os três lados separados por espaço: ", entrada => {
  const [a,b,c] = entrada.trim().split(/\s+/).map(Number);
  if (![a,b,c].every(n => Number.isFinite(n) && n > 0)) console.log("Informe três lados positivos.");
  else if (!(a+b>c && a+c>b && b+c>a)) console.log("Não forma um triângulo válido.");
  else if (a===b && b===c) console.log("Triângulo equilátero.");
  else if (a===b || a===c || b===c) console.log("Triângulo isósceles.");
  else console.log("Triângulo escaleno.");
  rl.close();
});

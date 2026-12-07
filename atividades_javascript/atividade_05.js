// 5. Verificar se um número é primo
const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
function ehPrimo(n) {
  if (!Number.isInteger(n) || n <= 1) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) if (n % i === 0) return false;
  return true;
}
rl.question("Digite um número inteiro: ", entrada => {
  const n = Number(entrada);
  if (!Number.isInteger(n)) console.log("Digite um inteiro válido.");
  else console.log(ehPrimo(n) ? "É primo." : "Não é primo.");
  rl.close();
});

// 12. Calculadora básica
const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
rl.question("Digite: número operação número (ex.: 8 * 3): ", entrada => {
  const partes = entrada.trim().split(/\s+/);
  const a = Number(partes[0]), op = partes[1], b = Number(partes[2]);
  if (partes.length !== 3 || Number.isNaN(a) || Number.isNaN(b)) console.log("Entrada inválida.");
  else {
    let resultado;
    switch (op) {
      case "+": resultado = a+b; break;
      case "-": resultado = a-b; break;
      case "*": resultado = a*b; break;
      case "/": resultado = b === 0 ? "Divisão por zero não é permitida." : a/b; break;
      default: resultado = "Operação inválida.";
    }
    console.log("Resultado:", resultado);
  }
  rl.close();
});

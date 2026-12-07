// 20. Transformar vetor conforme o índice (índices iniciam em zero)
const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
rl.question("Digite dez números inteiros positivos: ", entrada => {
  const original = entrada.trim().split(/\s+/).map(Number);
  if (original.length !== 10 || original.some(n => !Number.isInteger(n) || n <= 0)) console.log("Informe dez inteiros positivos.");
  else {
    const modificado = original.map((n,i) => i%2===0 ? n/2 : n*3);
    console.log("Original:", original);
    console.log("Modificado:", modificado);
  }
  rl.close();
});

// 9. Média de três notas e situação
const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
rl.question("Digite três notas separadas por espaço: ", entrada => {
  const notas = entrada.trim().split(/\s+/).map(Number);
  if (notas.length !== 3 || notas.some(Number.isNaN)) console.log("Notas inválidas.");
  else {
    const media = notas.reduce((s,n)=>s+n,0)/3;
    console.log("Média:", media.toFixed(2));
    console.log(media >= 7 ? "Aluno aprovado." : "Aluno reprovado.");
  }
  rl.close();
});

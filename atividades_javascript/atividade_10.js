// 10. Verificar direito à recuperação (critério adotado: média de 5 a menor que 7)
const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
rl.question("Digite três notas separadas por espaço: ", entrada => {
  const notas = entrada.trim().split(/\s+/).map(Number);
  if (notas.length !== 3 || notas.some(Number.isNaN)) console.log("Notas inválidas.");
  else {
    const media = notas.reduce((s,n)=>s+n,0)/3;
    console.log("Média:", media.toFixed(2));
    if (media >= 7) console.log("Aluno aprovado.");
    else if (media >= 5) console.log("Aluno reprovado, mas pode fazer recuperação.");
    else console.log("Aluno reprovado e não pode fazer recuperação.");
  }
  rl.close();
});

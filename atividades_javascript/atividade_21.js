// 21. Buscar nome em um vetor de dez pessoas
const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
rl.question("Digite dez nomes separados por vírgula: ", entrada => {
  const nomes = entrada.split(",").map(n => n.trim()).filter(Boolean);
  if (nomes.length !== 10) {
    console.log("Informe exatamente dez nomes, separados por vírgula.");
    rl.close();
  } else rl.question("Qual nome deseja procurar? ", busca => {
    const achou = nomes.some(n => n.toLocaleLowerCase("pt-BR") === busca.trim().toLocaleLowerCase("pt-BR"));
    console.log(achou ? "ACHEI" : "NÃO ACHEI");
    rl.close();
  });
});

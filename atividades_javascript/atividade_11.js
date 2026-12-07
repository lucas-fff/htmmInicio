// 11. Cálculo do IMC
// O programa calcula o índice. A interpretação em adolescentes exige referências
// específicas para idade e desenvolvimento; por isso, não aplica faixas adultas.
const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
rl.question("Peso em kg: ", pesoTxt => rl.question("Altura em metros: ", alturaTxt => {
  const peso = Number(pesoTxt), altura = Number(alturaTxt);
  if (!(peso > 0 && altura > 0)) console.log("Informe valores positivos.");
  else console.log("IMC calculado:", (peso/(altura*altura)).toFixed(2),
    "\nA interpretação para adolescentes deve usar referências específicas de idade e desenvolvimento.");
  rl.close();
}));

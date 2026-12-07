// 17. Cálculo do IMC
// Em adolescentes, a interpretação do IMC depende de idade e desenvolvimento.
// Este exercício calcula o índice sem aplicar classificações adultas.
const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
rl.question("Peso em kg: ", pesoTxt => rl.question("Altura em metros: ", alturaTxt => {
  const peso = Number(pesoTxt), altura = Number(alturaTxt);
  if (!(peso > 0 && altura > 0)) console.log("Informe peso e altura positivos.");
  else {
    const imc = peso/(altura*altura);
    console.log("IMC:", imc.toFixed(2));
    console.log("Para adolescentes, a avaliação deve considerar idade e desenvolvimento, não faixas adultas fixas.");
  }
  rl.close();
}));

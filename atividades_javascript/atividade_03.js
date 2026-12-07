// 3. Menu de cálculos geométricos
const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const perguntar = (texto) => new Promise(resolve => rl.question(texto, resolve));
(async () => {
  console.log("1 - Retângulo\n2 - Quadrado\n3 - Círculo\n4 - Triângulo (perímetro)");
  const opcao = await perguntar("Escolha uma opção: ");
  const n = async (t) => Number(await perguntar(t));
  if (opcao === "1") {
    const b = await n("Base: "), h = await n("Altura: ");
    console.log("Área:", b*h, "| Perímetro:", 2*(b+h));
  } else if (opcao === "2") {
    const l = await n("Lado: ");
    console.log("Área:", l*l, "| Perímetro:", 4*l);
  } else if (opcao === "3") {
    const r = await n("Raio: ");
    console.log("Área:", Math.PI*r*r, "| Perímetro:", 2*Math.PI*r);
  } else if (opcao === "4") {
    const a = await n("Lado A: "), b = await n("Lado B: "), c = await n("Lado C: ");
    console.log("Perímetro:", a+b+c);
  } else console.log("Opção inválida.");
  rl.close();
})();

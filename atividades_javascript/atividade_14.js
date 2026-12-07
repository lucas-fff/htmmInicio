// 14. Inverter uma string
const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
rl.question("Digite um texto: ", texto => {
  console.log("Texto invertido:", texto.split("").reverse().join(""));
  rl.close();
});

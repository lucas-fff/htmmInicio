// 4. Fahrenheit para Celsius
const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
rl.question("Temperatura em Fahrenheit: ", entrada => {
  const f = Number(entrada);
  if (Number.isNaN(f)) console.log("Valor inválido.");
  else console.log(`${f} °F equivalem a ${((5/9)*(f-32)).toFixed(2)} °C`);
  rl.close();
});

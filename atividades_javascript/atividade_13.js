// 13. Rolar um dado para dois jogadores
const dado1 = Math.floor(Math.random()*6)+1;
const dado2 = Math.floor(Math.random()*6)+1;
console.log(`Jogador 1: ${dado1}\nJogador 2: ${dado2}`);
console.log(dado1 > dado2 ? "Jogador 1 venceu!" : dado2 > dado1 ? "Jogador 2 venceu!" : "Empate!");

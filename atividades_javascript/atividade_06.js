// 6. Gerar 1000 números inteiros aleatórios
const numeros = Array.from({ length: 1000 }, () => Math.floor(Math.random() * 1000) + 1);
console.log(numeros);

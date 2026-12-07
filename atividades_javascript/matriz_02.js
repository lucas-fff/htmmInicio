// Matrizes 2. Matriz 50x50 e diagonal principal
const n=50;
const mat=Array.from({length:n},()=>Array.from({length:n},()=>Number((Math.random()*100).toFixed(2))));
const diagonal=mat.map((linha,i)=>linha[i]);
console.log("Vetor da diagonal principal:", diagonal);

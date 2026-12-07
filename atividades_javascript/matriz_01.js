// Matrizes 1. Matriz 10x15, somas das linhas e colunas
const linhas = 10, colunas = 15;
const mat = Array.from({length:linhas},()=>Array.from({length:colunas},()=>Math.floor(Math.random()*100)));
console.log("Matriz:", mat);
mat.forEach((linha,i)=>{
  const soma = linha.reduce((acc,n)=>acc+n,0);
  console.log(`Linha ${i+1}: soma ${soma} (${soma%2===0?"par":"ímpar"})`);
});
for(let j=0;j<colunas;j++){
  let soma=0;
  for(let i=0;i<linhas;i++) soma+=mat[i][j];
  console.log(`Coluna ${j+1}: soma ${soma} (${soma%2===0?"par":"ímpar"})`);
}

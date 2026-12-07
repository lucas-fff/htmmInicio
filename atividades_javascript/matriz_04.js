// Matrizes 4. Multiplicação de duas matrizes
function multiplicar(A,B){
  if(!A.length||!B.length||A[0].length!==B.length) throw new Error("Dimensões incompatíveis.");
  const C=Array.from({length:A.length},()=>Array(B[0].length).fill(0));
  for(let i=0;i<A.length;i++) for(let j=0;j<B[0].length;j++)
    for(let k=0;k<B.length;k++) C[i][j]+=A[i][k]*B[k][j];
  return C;
}
// Exemplo: A é 2x3 e B é 3x2.
const A=[[1,2,3],[4,5,6]], B=[[7,8],[9,10],[11,12]];
console.log("A:",A,"\nB:",B,"\nA x B:",multiplicar(A,B));

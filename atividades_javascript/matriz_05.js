// Matrizes 5. Soma de duas matrizes
function somar(A,B){
  if(A.length!==B.length||A.some((linha,i)=>linha.length!==B[i].length))
    throw new Error("As matrizes devem ter as mesmas dimensões.");
  return A.map((linha,i)=>linha.map((v,j)=>v+B[i][j]));
}
const A=[[1,2,3],[4,5,6]], B=[[6,5,4],[3,2,1]];
console.log("Soma:",somar(A,B));

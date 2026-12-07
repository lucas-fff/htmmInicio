// Matrizes 3. Matriz transposta
function transpor(matriz) {
  if (!matriz.length || !matriz[0].length || !matriz.every(l=>l.length===matriz[0].length))
    throw new Error("A matriz deve ser retangular e não vazia.");
  return matriz[0].map((_,j)=>matriz.map(linha=>linha[j]));
}
const readline=require("readline");
const rl=readline.createInterface({input:process.stdin,output:process.stdout});
rl.question("Digite o número de linhas e colunas (ex.: 2 3): ",dim=>{
  const [l,c]=dim.trim().split(/\s+/).map(Number);
  if(!Number.isInteger(l)||!Number.isInteger(c)||l<1||c<1){console.log("Dimensões inválidas.");rl.close();return;}
  const matriz=[];
  let i=0;
  const lerLinha=()=>{
    if(i===l){console.log("Original:",matriz);console.log("Transposta:",transpor(matriz));rl.close();return;}
    rl.question(`Linha ${i+1} (${c} números): `,txt=>{
      const linha=txt.trim().split(/\s+/).map(Number);
      if(linha.length!==c||linha.some(Number.isNaN)){console.log("Linha inválida; tente novamente.");lerLinha();}
      else{matriz.push(linha);i++;lerLinha();}
    });
  }; lerLinha();
});

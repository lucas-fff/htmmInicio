// Matrizes 6. Matriz 4x4 com menu de funcionalidades
const readline=require("readline");
const rl=readline.createInterface({input:process.stdin,output:process.stdout});
const perguntar=t=>new Promise(resolve=>rl.question(t,resolve));
(async()=>{
  const matriz=[];
  for(let i=0;i<4;i++){
    while(true){
      const linha=(await perguntar(`Digite os 4 valores da linha ${i+1}: `)).trim().split(/\s+/).map(Number);
      if(linha.length===4&&linha.every(Number.isFinite)){matriz.push(linha);break;}
      console.log("Entrada inválida. Digite quatro números.");
    }
  }
  while(true){
    console.log("\\n1-Imprimir matriz\\n2-Somar quadrados da primeira coluna\\n3-Somar terceira linha\\n4-Somar diagonal principal\\n5-Somar índices pares da segunda linha\\n0-Sair");
    const op=await perguntar("Opção: ");
    if(op==="0") break;
    switch(op){
      case "1": console.table(matriz); break;
      case "2": console.log("Soma dos quadrados:",matriz.reduce((s,l)=>s+l[0]**2,0)); break;
      case "3": console.log("Soma da terceira linha:",matriz[2].reduce((s,n)=>s+n,0)); break;
      case "4": console.log("Soma da diagonal:",matriz.reduce((s,l,i)=>s+l[i],0)); break;
      case "5": console.log("Soma dos índices pares da segunda linha:",matriz[1][0]+matriz[1][2]); break;
      default: console.log("Opção inexistente.");
    }
  }
  rl.close();
})();

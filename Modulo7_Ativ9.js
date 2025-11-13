const input = require('readline-sync');

let matrizInteiros = new Array(3);

for (let indiceLinha = 0; indiceLinha < matrizInteiros.length; indiceLinha++){
    matrizInteiros[indiceLinha] = Array(3);
}

for (let indiceLinha = 0; indiceLinha < matrizInteiros.length; indiceLinha++){
  
    for (let indiceColuna = 0; indiceColuna < matrizInteiros.length; indiceColuna++){
      
      matrizInteiros[indiceLinha][indiceColuna] = input.questionInt(`Digite o numero do elemento [${indiceLinha}][${indiceColuna}]: `);
  
    }
    
}

console.log(`\nElementos da Diagonal Principal: ${matrizInteiros[0][0]} ${matrizInteiros[1][1]} ${matrizInteiros[2][2]}`)
console.log(`\nElementos da Diagonal Secundaria: ${matrizInteiros[0][2]} ${matrizInteiros[1][1]} ${matrizInteiros[2][0]}`)
console.log(`\nSoma dos Elementos da Diagonal Principal: ${(matrizInteiros[0][0]+matrizInteiros[1][1]+matrizInteiros[2][2])}`)
console.log(`\nSoma dos Elementos da Diagonal Secundaria: ${(matrizInteiros[0][2]+matrizInteiros[1][1]+matrizInteiros[2][0])}`)


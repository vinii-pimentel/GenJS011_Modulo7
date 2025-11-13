const input = require('readline-sync');

let soma=0
let vetorSoma = Array(10)

let matriz = new Array(10);
//console.table(matriz);
for (let indiceLinha = 0; indiceLinha < matriz.length; indiceLinha++){
    matriz[indiceLinha] = new Array(4);
}

for (let indiceLinha = 0; indiceLinha < matriz.length; indiceLinha++){
    for (let indiceColuna = 0; indiceColuna < matriz[indiceLinha].length; indiceColuna++){
      matriz[indiceLinha][indiceColuna] = input.questionFloat(`Digite o numero do elemento [${indiceLinha}][${indiceColuna}]: `);
      //matriz[indiceLinha][indiceColuna] = soma++;
    }
}
soma=0

for (let indiceLinha = 0; indiceLinha < matriz.length; indiceLinha++){
    for (let indiceColuna = 0; indiceColuna < matriz[indiceLinha].length; indiceColuna++)
        soma += matriz[indiceLinha][indiceColuna];

     // Guarda o resultado da soma no vetor auxiliar
     vetorSoma[indiceLinha] = soma/4

     // Zera a variável soma, para receber a soma dos elementos da próxima coluna
     soma = 0;
}
console.log(`\nMatriz de notas de entradas:`)
console.table(matriz);
console.log(`\n\nVetor com as médias por coluna:`)
console.table(vetorSoma);

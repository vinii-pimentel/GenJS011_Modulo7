const input = require('readline-sync');

let vetor = [2,5,1,3,4,9,7,8,10,6];

numEntry= input.questionInt(`\nInsira o numero que deseja buscar:\n`, {limitMessage: 'Digite um numero inteiro!'});
//Usando método indexOf
if (vetor.indexOf(numEntry)==-1){
    console.log(`\nO numero ${numEntry} não foi encontrado!`);
}
else{
    console.log(`\nO numero ${numEntry} esta localizado na posicao: ${vetor.indexOf(numEntry)}`);
}

//############# BUSCA USANDO FOR ################## versão alternativa usando Laços condicionais e de Repetição como proof of concept
// let numEntry,pos=10;
// for(let i=0; i < vetor.length; i++){

//     if(vetor[i] == numEntry){
//         pos = i;//Salva a posição do vetor
//         console.log(`\n ${pos} index`);
//     }
// }

//Como sabemos que o vetor só tem 10 células iremos validar que o número procurado não está em nenhuma célula do vetor ao saber que a variável pos(posição) não foi atualizada durante o 'for' e por isso ainda é igual a 10
// if (pos>9){
//     console.log(`\nO numero ${numEntry} não foi encontrado!`);
// }
// else{
//     console.log(`\nO numero ${numEntry} esta localizado na posicao: ${pos}`);
// }
const input = require('readline-sync');

let numEntry,sum=0;

do {
    numEntry= input.questionInt(`Insira os numeros positivos a serem somados ou insira 0 para finalizar o programa:\n`, {limitMessage: 'Digite um numero inteiro!'});
    if(numEntry>0){
        sum=numEntry+sum;
    }
}while(numEntry!=0);
console.log(`\nA soma dos números positivos é: : ${sum}`);
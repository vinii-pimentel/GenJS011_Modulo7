const input = require('readline-sync');

let idade,minus21=0,plus50=0;
idade= input.questionInt("Insira a idade da pessoa, insira um numero negativo para finalizar a recursiva: ");//para dar um valor inicial para a variável que irá reger o loop ou finalizar aqui mesmo

while(idade>-1){
    if(idade<21){
        minus21++;    
    }
    else if(idade>50){
        plus50++;
    }
    idade= input.questionInt("Insira a idade da pessoa, insira um numero negativo para finalizar a recursiva: ");
}
console.log(`\nTotal de pessoas menores de 21 anos: ${minus21}\nTotal de pessoas maiores de 50 anos: ${plus50}`);
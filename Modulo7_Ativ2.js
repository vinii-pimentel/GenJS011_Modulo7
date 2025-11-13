const input = require('readline-sync');

let n1,pares=0;

for (let i=0;i<10;i++){
    n1= input.questionInt(`Insira o ${i}o numero da operacao:\n`);
    if(n1%2==0){
        pares++
    }
}

console.log(`\nTotal de numeros pares: ${pares}\nTotal de numeros impares ${10 - pares}`);
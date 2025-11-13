const input = require('readline-sync');

let n1,n2;

n1= input.questionInt("Insira o primeiro numero da operacao, deve ser menor que o segundo: ");
n2= input.questionInt("Insira o segundo numero da operacao: ");
if(n1<n2){
    for (let i=n1;i<=n2;i++){
        if(i%3==0 && i%5==0){
            console.log(`\n${i} e multiplo de 3 e 5!`);
        }
    }
}

else{
    console.log(`\nIntervalo invalido, comece novamente!`);
}
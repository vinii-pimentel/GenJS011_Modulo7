const input = require('readline-sync');

let numEntry,sum=0,med=0,cont=0;

do {
    numEntry= input.questionInt(`Insira o grupo de numeros multiplos de 3 para tirarmos a media ou insira 0 para finalizar o programa:\n`, {limitMessage: 'Digite um numero inteiro!'});
    
    if(numEntry==0){//Por ser obrigado a usar DO...WHILE é preciso colocar um validador aqui para o 0, caso contrário ele entra no contador de elementos para divisão da média
        sum=numEntry+sum;//Essa linha não faz nada Soma o que tinhamos + 0
    }
    else if(numEntry%3==0){
        sum=numEntry+sum;
        cont++;//Contador de quantos números que passaram na fila são múltiplos de 3
    }
}while(numEntry!=0);

med=sum/cont;

console.log(`\nA média de todos os números múltiplos de 3 é: ${med}`);
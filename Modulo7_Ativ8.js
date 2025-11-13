const input = require('readline-sync');

const vetor = [];
    let sum = 0;
    for (let i=0;i<10;i++){
        vetor[i] = input.questionInt(`Insira o valor da celula ${i}\n`, {limitMessage: 'Digite um numero inteiro!'});
    }

    console.log(`Elementos nos índices ímpares: `)
    for (let i=1;i<vetor.length;i+=2){
        console.log(vetor[i]);
    }

    console.log(`Elementos pares no vetor: `)
    for (let i=0; i<vetor.length;i++){
        if (vetor[i]%2 == 0){
            console.log(vetor[i]);
        }
    }

    console.log(`Soma de todos os elementos númericos: `)
    for (let i=0;i<vetor.length;i++){
        sum = vetor[i] + sum;
    }
    console.log(sum);

    console.log(`Média dos elementos do Vetor: `)
    let real = sum/10;
    console.log(real.toFixed(2));
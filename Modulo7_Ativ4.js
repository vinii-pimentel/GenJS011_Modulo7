const input = require('readline-sync');

let idade,gen=0,dev=0,boo=true;
let cont1=0, cont2=0, cont3=0, cont4=0, total=0, sumIdade=0;
let min=1, max;

while(boo==true){
    idade= input.questionInt(`Insira a idade do Colaborador: `);
    if(idade>17){
        gen= input.questionInt(`Insira a identidade de gênero do Colaborador:\n1 - Mulher Cis\n2 - Homem Cis\n3 - Não Binário\n4 - Mulher Trans\n5 - Homem Trans\n6 - Outros\n`, {limitMessage: 'Digite um numero valido!'});
        //Loop para verificar se o valor de entrada acima é válido
        while (true) {
            max=6;
            if (gen>= min && gen<= max) {
                break;
            } else {
                console.log(`\nValor invalido. Insira um dos valores da lista`);
                gen= input.questionInt(`Insira a identidade de gênero do Colaborador:\n1 - Mulher Cis\n2 - Homem Cis\n3 - Não Binário\n4 - Mulher Trans\n5 - Homem Trans\n6 - Outros\n`, {limitMessage: 'Digite um numero valido!'});
            }
        }

        dev= input.questionInt(`\nInsira qual a especialidade do Desenvolvedor:\n1 - Backend\n2 - Frontend\n3 - Mobile\n4 - Fullstack\n`);
        //Loop para verificar se o valor de entrada acima é válido
        while (true) {
            max=4;
            if (dev>= min && dev<= max) {
                break;
            } else {
                console.log(`\nValor invalido. Insira um dos valores da lista`);
                dev= input.questionInt(`\nInsira qual a especialidade do Desenvolvedor:\n1 - Backend\n2 - Frontend\n3 - Mobile\n4 - Fullstack\n`);
            }
        }

        if(dev==1){
            cont1++;//Numero de devs Backend
        }
        else if(gen==1 || gen==4 && dev==2){
            cont2++;//Numero de Mulheres Cis ou Trans e dev Frontend
        }
        else if(gen==2 || gen==5 && dev==3 && idade>40){
            cont3++;//Numero de Homens Cis ou Trans, devs Mobile e maiores de 40 anos
        }
        else if(gen==3 && dev==4 && idade<30){
            cont4++;//Numero de Não Binários, devs Fullstack e menores de 30 anos
        }
        
        total++//Total de respondentes
        sumIdade=sumIdade+idade;//Soma das Idades para tirar a média no fim
    }
    else{
        console.log(`\nNão podemos contratar uma pessoa com ${idade} anos. Informe uma idade valida`);
    }
    
    //Validar se retorna o loop ou sai da recursividade e exibe dados na tela
    boo= input.keyInYNStrict(`\nDeseja continuar a insercao de dados de um novo Colaborador?`);
}
if(total==0){
    medIdade=0;//Se ninguém respondeu insere zero na variável de média da Idade, caso contrário dará erro ao tentar fazer a operação pois terá divisão com zero
}
else{
    medIdade=sumIdade/total;//Média da idade de todos os respondentes
}

console.log(`\nTotal de pessoas desenvolvedoras Backend: ${cont1}\nTotal de Mulheres Cis e Trans desenvolvedoras Frontend: ${cont2}\nTotal de Homens Cis e trans desenvolvedores Mobile maiores de 40 anos: ${cont3}\nTotal de Pessoas Não Binárias desenvolvedoras Fullstack menores de 30: ${cont4}\nO número total de pessoas que responderam a pesquisa: ${total}\nA média de idade das pessoas que responderam a pesquisa: ${medIdade}`);
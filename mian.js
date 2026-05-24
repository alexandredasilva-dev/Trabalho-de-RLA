const prompt = require('prompt-sync')();
// trabalho de raciocinio logico algortimo

var numero_de_alunos;
var vetorAV1 = [];
var vetorAV2 = [];
var vetormedia = [];
var Aprovado = 0;
var Reprovado = 0;
var status = [];
var aluno = [];
var temp = 0;

numero_de_alunos = Number(prompt(" Digite o número de alunos "));

for (i=0 ; i < numero_de_alunos ; i++){
    vetorAV1[i]= parseFloat(prompt("Digite AV1 = "));
    vetorAV2[i]= parseFloat(prompt("Digite AV2 = "));
    vetormedia[i] = (vetorAV1[i] + vetorAV2[i]) /2;
    status[i]
    aluno[i] = i + 1

    if (vetormedia[i]>5){
        status[i] = "Aprovado"
        Aprovado = Aprovado +1
    }
    else {
        status[i] = "Reprovado"
        Reprovado = Reprovado +1
    }

    console.log(vetormedia[i])

    

}


for (i=0 ; i < numero_de_alunos ; i++){
    for (j=0 ; j < numero_de_alunos ; j++ ){
        if (vetormedia[j] > vetormedia[j + 1]){
            temp = vetormedia[j]
            vetormedia[j] = vetormedia[j + 1]
            vetormedia[j + 1] = temp
            temp = aluno[j]
            aluno[j] = aluno[j +1]
            aluno[j + 1 ] = temp
            temp = status[j]
            status[j] = status [j +1]
            status[j +1] = temp
                }
    }
    
    
}

for (i=0 ; i < numero_de_alunos ; i++){
   console.log ( "Aluno " + aluno[i]  , vetormedia[i], status[i])
} 

    
    console.log("Total de Aprovados ", Aprovado)
    console.log("Total de Reprovado ", Reprovado)


// QUESTÃO 1

function calcularMedia(nota1, nota2) {
    return (nota1 + nota2) / 2;
}

let media = calcularMedia(7, 8);

console.log("Média:", media);

if (media >= 6) {
    console.log("Aprovado");
} else {
    console.log("Reprovado");
}


// QUESTÃO 2

// let pode ter seu valor alterado
let idade = 15;
idade = 16;
console.log(idade);

// const não pode ser reatribuído
const nome = "João";
console.log(nome);

// == compara os valores
console.log(5 == "5");   // true

// === compara valor e tipo
console.log(5 === "5");  // false
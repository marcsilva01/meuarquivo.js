
let notas = [];

let nota1 = prompt("Digite a primeira nota:");
notas.push(parseFloat(nota1));

let nota2 = prompt("Digite a segunda nota:");
notas.push(parseFloat(nota2));

let nota3 = prompt("Digite a terceira nota:");
notas.push(parseFloat(nota3));

let nota4 = prompt("Digite a quarta nota:");
notas.push(parseFloat(nota4));

console.log("Primeira nota:", notas[0]);
alert("Primeira nota:" +notas[0]);
console.log("Segunda nota:", notas[1]);
alert("Segunda nota:" +notas[1]);
console.log("Terceira nota:", notas[2]);
alert("Terceira nota:" +notas[2])
console.log("Quarta nota:", notas[3]);
alert("Quarta nota:" +notas[3]);
let soma = notas[0] + notas[1] + notas[2] + notas[3];
console.log("Soma das notas:", soma);
alert("Soma das notas:" +soma);
let media = soma / 4;
console.log("Média das notas:", media);
alert("Média das notas: " +media);

if (media >=7) {
    console.log("Aprovado");
    alert("aprovado");
} else {
    console.log("Reprovado");
    alert("reprovado");
}
   


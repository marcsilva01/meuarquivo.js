
let operação = prompt("Digite a operação (+, -, *, / ou adicao/subtracao/multiplicacao/divisao):").trim().toLowerCase();
let numero1 = parseFloat(prompt("Digite o primeiro numero: "));
let numero2 = parseFloat(prompt("Digite o segundo numero: "));
let resultado = 0;

if (Number.isNaN(numero1) || Number.isNaN(numero2)) {
    alert("Digite números válidos.");
} else {
    switch (operação) {
        case "+":
        case "adicao":
            resultado = numero1 + numero2;
            console.log("Resultado: " +resultado);
            alert("Resultado: " +resultado);
            break;
        case "-":
        case "subtracao":
            resultado = numero1 - numero2;
            console.log("Resultado: " +resultado);
            alert("Resultado: " +resultado);
            break;
        case "*":
        case "multiplicacao":
            resultado = numero1 * numero2;
            console.log("Resultado: " +resultado);
            alert("Resultado: " + resultado);
            break;
        case "/":
        case "divisao":
            if (numero2 === 0) {
                alert("Não é possível dividir por zero.");
                console.log("Divisão por zero.");
                break;
            }
            resultado = numero1 / numero2;
            console.log("Resultado: " +resultado);
            alert("Resultado: " +resultado);
            break;
        default:
            alert("Operação invalida");
            console.log("Operação invalida");
            break;
    }
}

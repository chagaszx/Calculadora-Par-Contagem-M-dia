
let num1 = Number(window.prompt("Digite o primeiro número:"));
let num2 = Number(window.prompt("Digite o segundo número:"));


let operacao = window.prompt("Digite a operação desejada: +, -, * ou /");


let resultado;


if (operacao === "+") {
    resultado = num1 + num2;
} else if (operacao === "-") {
    resultado = num1 - num2;
} else if (operacao === "*") {
    resultado = num1 * num2;
} else if (operacao === "/") {
    if (num2 !== 0) {
        resultado = num1 / num2;
    } else {
        resultado = "Erro: Divisão por zero!";
    }
} else {
    resultado = "Operação inválida!";
}


alert("O resultado é: " + resultado);

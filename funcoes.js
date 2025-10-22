let valor1 = 10;
let valor2 = 10;

function operacao(v1, v2, op) {
    let resultado;
    if (op == "soma"){
        resultado = v1 + v2;
    } else if (op == "sub") {
        resultado = v1 - v2;
    } else {
        resultado = v1 * v2;
    }
    return resultado;
}

console.log("Soma: "+operacao(14, 20, "soma"));
console.log("Subtração: "+operacao(2, 2, "sub"));
console.log("Mult: "+operacao(14, 20));

/*
let valor1 = 10;
let valor2 = 10;

let soma = valor1 + valor2;
let sub = valor1 - valor2;
let mult = valor1 * valor2;

console.log(soma);
console.log(sub);
console.log(mult); */
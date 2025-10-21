// Atividade 2

let a = 10;
let b = 6;

class CalculadoraSimples {
    somar(a, b) {
        return a + b;
    }

    subtrair(a, b) {
        return a - b;
    }

    multiplicar(a, b) {
        return a * b;
    }

    dividir(a, b) {
        return a / b;
    }
}

let calc = new CalculadoraSimples();
console.log(`A soma de ${a} + ${b} é:`); console.log(calc.somar(a, b));
console.log(`A subtração de ${a} - ${b} é:`); console.log(calc.subtrair(a, b));
console.log(`A multiplicação de ${a} * ${b} é:`); console.log(calc.multiplicar(a, b));
console.log(`A divisão de ${a} / ${b} é:`); console.log(calc.dividir(a, b));


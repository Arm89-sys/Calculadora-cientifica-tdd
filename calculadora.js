/*
 CALCULADORA CIENTIFICA
 Archivo: calculadora.js
*/

// 1. SUMA
function sumar(a, b) {
    return a + b;
}

// 2. RESTA
function restar(a, b) {
    return a - b;
}

// 3. MULTIPLICACION
function multiplicar(a, b) {
    return a * b;
}

// 4. DIVISION
function dividir(a, b) {
    if (b === 0) {
        throw new Error("No se puede dividir entre cero");
    }

    return a / b;
}

// Funcion auxiliar: valor absoluto
function valorAbsoluto(numero) {
    return numero < 0 ? -numero : numero;
}

// 5. RAIZ CUADRADA
// Metodo de Newton-Raphson
function raizCuadrada(numero) {

    if (numero < 0) {
        throw new Error("No existe raiz real de un numero negativo");
    }

    if (numero === 0) {
        return 0;
    }

    let aproximacion = numero > 1 ? numero : 1;

    for (let i = 0; i < 100; i++) {

        const nuevaAproximacion = dividir(
            sumar(aproximacion, dividir(numero, aproximacion)),
            2
        );

        if (valorAbsoluto(nuevaAproximacion - aproximacion) < 0.0000001) {
            return nuevaAproximacion;
        }

        aproximacion = nuevaAproximacion;
    }

    return aproximacion;
}

// 6. FUNCION EXPONENCIAL
// Metodo: serie de Taylor con reduccion del argumento
function exponencial(x) {

    let argumento = x;
    let repeticiones = 0;

    // Reducimos el argumento para mejorar la convergencia
    while (valorAbsoluto(argumento) > 1) {
        argumento = dividir(argumento, 2);
        repeticiones++;
    }

    // Calculamos e^argumento mediante la serie de Taylor
    let suma = 1;
    let termino = 1;

    for (let i = 1; i <= 100; i++) {

        termino = dividir(
            multiplicar(termino, argumento),
            i
        );

        suma = sumar(suma, termino);

        if (valorAbsoluto(termino) < 0.000000001) {
            break;
        }
    }

    // Recuperamos el valor original elevando al cuadrado
    for (let i = 0; i < repeticiones; i++) {
        suma = multiplicar(suma, suma);
    }

    return suma;
}

// Exportar funciones para las pruebas automatizadas
if (typeof module !== "undefined") {
    module.exports = {
        sumar,
        restar,
        multiplicar,
        dividir,
        raizCuadrada,
        exponencial
    };
}

/*
 PROYECTO: CALCULADORA CIENTIFICA
*/

// 1. FUNCIONES DE PRUEBA

function comprobarIgualdad(nombre, resultado, esperado) {
    if (resultado === esperado) {
        console.log("PASS: " + nombre);
    } else {
        console.log("FAIL: " + nombre +
            " | Esperado: " + esperado +
            " | Obtenido: " + resultado);
    }
}

function comprobarAproximacion(nombre, resultado, esperado) {
    const diferencia = Math.abs(resultado - esperado);

    if (diferencia < 0.001) {
        console.log("PASS: " + nombre);
    } else {
        console.log("FAIL: " + nombre);
    }
}

function comprobarError(nombre, funcion) {
    try {
        funcion();
        console.log("FAIL: " + nombre);
    } catch (error) {
        console.log("PASS: " + nombre);
    }
}
// IMPLEMENTACION DE LA SUMA

// 2. PRUEBAS DE SUMA
function sumar(a, b) {
    return a + b;
}
comprobarIgualdad(
    "Suma de numeros decimales",
    sumar(2.5, 3.5),
    6
);
console.log("\n--- PRUEBAS DE SUMA ---");

comprobarIgualdad(
    "Suma de positivos",
    sumar(2, 3),
    5
);

comprobarIgualdad(
    "Suma de negativos",
    sumar(-2, -3),
    -5
);

// 3. PRUEBAS DE RESTA

console.log("\n--- PRUEBAS DE RESTA ---");

comprobarIgualdad(
    "Resta de numeros",
    restar(8, 3),
    5
);

comprobarIgualdad(
    "Resta con resultado negativo",
    restar(3, 8),
    -5
);

// 4. PRUEBAS DE MULTIPLICACION

console.log("\n--- PRUEBAS DE MULTIPLICACION ---");

comprobarIgualdad(
    "Multiplicacion de positivos",
    multiplicar(4, 3),
    12
);

// 5. PRUEBAS DE DIVISION

console.log("\n--- PRUEBAS DE DIVISION ---");

comprobarIgualdad(
    "Division exacta",
    dividir(10, 2),
    5
);

comprobarError(
    "Division entre cero",
    () => dividir(10, 0)
);

// 6. PRUEBAS DE RAIZ CUADRADA

console.log("\n--- PRUEBAS DE RAIZ CUADRADA ---");

comprobarAproximacion(
    "Raiz cuadrada de 25",
    raizCuadrada(25),
    5
);

comprobarAproximacion(
    "Raiz cuadrada de 2",
    raizCuadrada(2),
    1.41421356
);

comprobarError(
    "Raiz de numero negativo",
    () => raizCuadrada(-4)
);

// 7. PRUEBAS DE EXPONENCIAL

console.log("\n--- PRUEBAS DE EXPONENCIAL ---");

comprobarAproximacion(
    "Exponencial de cero",
    exponencial(0),
    1
);

comprobarAproximacion(
    "Exponencial de uno",
    exponencial(1),
    2.7182818
);

comprobarAproximacion(
    "Exponencial de menos uno",
    exponencial(-1),
    0.367879
);

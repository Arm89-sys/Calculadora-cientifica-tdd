/*
 CALCULADORA CIENTIFICA
 Archivo: calculadora.test.js
 Pruebas automatizadas
*/

const {
    sumar,
    restar,
    multiplicar,
    dividir,
    raizCuadrada,
    exponencial
} = require("./calculadora.js");

let pruebasSuperadas = 0;
let pruebasFallidas = 0;

// Comprobar resultados exactos
function comprobarIgualdad(nombre, resultado, esperado) {

    if (resultado === esperado) {
        console.log("PASS: " + nombre);
        pruebasSuperadas++;
    } else {
        console.log("FAIL: " + nombre);
        console.log("Esperado: " + esperado);
        console.log("Obtenido: " + resultado);
        pruebasFallidas++;
    }
}

// Comprobar resultados aproximados
function comprobarAproximacion(nombre, resultado, esperado) {

    let diferencia = resultado - esperado;

    if (diferencia < 0) {
        diferencia = -diferencia;
    }

    if (Number.isFinite(resultado) && diferencia < 0.001) {
        console.log("PASS: " + nombre);
        pruebasSuperadas++;
    } else {
        console.log("FAIL: " + nombre);
        console.log("Esperado: " + esperado);
        console.log("Obtenido: " + resultado);
        pruebasFallidas++;
    }
}

// Comprobar que se producen errores
function comprobarError(nombre, funcion) {

    try {
        funcion();
        console.log("FAIL: " + nombre);
        pruebasFallidas++;
    } catch (error) {
        console.log("PASS: " + nombre);
        pruebasSuperadas++;
    }
}

// ============================================
// PRUEBAS DE SUMA
// ============================================

console.log("\n--- PRUEBAS DE SUMA ---");

comprobarIgualdad("Suma de positivos", sumar(2, 3), 5);
comprobarIgualdad("Suma de negativos", sumar(-2, -3), -5);
comprobarIgualdad("Suma de decimales", sumar(2.5, 3.5), 6);

// ============================================
// PRUEBAS DE RESTA
// ============================================

console.log("\n--- PRUEBAS DE RESTA ---");

comprobarIgualdad("Resta de positivos", restar(8, 3), 5);
comprobarIgualdad("Resta negativa", restar(3, 8), -5);
comprobarIgualdad("Resta de decimales", restar(7.5, 2.5), 5);

// ============================================
// PRUEBAS DE MULTIPLICACION
// ============================================

console.log("\n--- PRUEBAS DE MULTIPLICACION ---");

comprobarIgualdad("Multiplicacion de positivos", multiplicar(4, 3), 12);
comprobarIgualdad("Multiplicacion negativa", multiplicar(-2, 3), -6);
comprobarIgualdad("Multiplicacion de decimales", multiplicar(2.5, 4), 10);

// ============================================
// PRUEBAS DE DIVISION
// ============================================

console.log("\n--- PRUEBAS DE DIVISION ---");

comprobarIgualdad("Division exacta", dividir(10, 2), 5);
comprobarIgualdad("Division de decimales", dividir(7.5, 2.5), 3);

comprobarError(
    "Division entre cero",
    () => dividir(10, 0)
);

// ============================================
// PRUEBAS DE RAIZ CUADRADA
// ============================================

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

comprobarAproximacion(
    "Raiz cuadrada de 0",
    raizCuadrada(0),
    0
);

comprobarError(
    "Raiz cuadrada de numero negativo",
    () => raizCuadrada(-4)
);

// ============================================
// PRUEBAS DE FUNCION EXPONENCIAL
// ============================================

console.log("\n--- PRUEBAS DE EXPONENCIAL ---");

comprobarAproximacion(
    "Exponencial de cero",
    exponencial(0),
    1
);

comprobarAproximacion(
    "Exponencial de uno",
    exponencial(1),
    2.718281828
);

comprobarAproximacion(
    "Exponencial de menos uno",
    exponencial(-1),
    0.367879441
);

// ============================================
// RESUMEN FINAL
// ============================================

console.log("\n================================");
console.log("RESUMEN DE LAS PRUEBAS");
console.log("================================");

console.log("Pruebas superadas: " + pruebasSuperadas);
console.log("Pruebas fallidas: " + pruebasFallidas);
console.log("Total: " + (pruebasSuperadas + pruebasFallidas));

if (pruebasFallidas === 0) {
    console.log("RESULTADO: TODAS LAS PRUEBAS SUPERADAS");
} else {
    console.log("RESULTADO: EXISTEN PRUEBAS FALLIDAS");
}
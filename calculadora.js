// Funcion de suma
function sumar(a, b) {

    return a + b;

}

// Exportacion para utilizarla
// posteriormente en Node.js

if (typeof module !== "undefined") {

    module.exports = {
        sumar
    };

}

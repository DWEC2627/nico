//refix
"use strict";

// Funcion para mostrar el estado inicial del catalogo
function iniciarEstado51(elemento) {

    // Guardamos el mensaje inicial
    const mensajeInicial = "10 películas disponibles";

    // Modificamos el contenido del elemento
    elemento.textContent = mensajeInicial;


    // Esperamos tres segundos
    setTimeout(function () {

        // Comprobamos que otro ejercicio
        // no haya modificado el mensaje

        if (elemento.textContent === mensajeInicial) {

            elemento.textContent = "Catálogo actualizado";

        }

    }, 3000);

}


// Seleccionamos el elemento del estado del catalogo
const estado51 = document.getElementById("estado");


// Comprobamos si existe el estado de carga de RA7
const estadoCarga51 = document.getElementById("estadoCarga");


// Ejecutamos el ejercicio cuando existe el elemento
// y el estado no esta controlado por la unidad 7

if (estado51 && !estadoCarga51) {

    iniciarEstado51(estado51);

}
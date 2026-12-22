//refix
"use strict";

// Comprobamos si el desplegable solo tiene la opcion Todos
if (genero57.options.length === 1) {

    // Recorremos las casillas de generos del ejercicio 5.7
    for (const casilla of casillas57) {

        // Obtenemos el nombre del genero
        const genero = casilla.value;

        // Creamos una nueva opcion en el desplegable
        genero57.add(new Option(genero, genero));

    }

}


// Quitamos los eventos anteriores del ejercicio 5.7
// para evitar que se ejecuten dos veces
genero57.onchange = null;
orden57.onchange = null;
grupoGeneros57.onchange = null;


// Quitamos los eventos individuales de las casillas
for (const casilla of casillas57) {

    casilla.onchange = null;

}


// El ejercicio 6.2 controla la disponibilidad
soloDisponibles57.onchange = null;


// Evento para el desplegable de generos
genero57.addEventListener("change", function () {

    // Desmarcamos las casillas de generos
    // para evitar conflictos entre los filtros
    for (const casilla of casillas57) {

        casilla.checked = false;

    }

    // Actualizamos el catalogo
    mostrarCatalogo57();

});


// Evento para seleccionar varios generos
// Utilizamos la delegacion de eventos
grupoGeneros57.addEventListener("change", function () {

    // Volvemos a seleccionar Todos en el desplegable
    genero57.value = "";

    // Actualizamos el catalogo con los generos seleccionados
    mostrarCatalogo57();

});


// Evento para cambiar la ordenacion de las peliculas
orden57.addEventListener("change", mostrarCatalogo57);
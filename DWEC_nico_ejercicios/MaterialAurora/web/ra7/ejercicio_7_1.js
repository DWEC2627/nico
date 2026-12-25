//refix
"use strict";

// Funcion para leer un archivo JSON
function leerJSON71(ruta, signal) {

    // Realizamos la peticion al servidor
    return fetch(ruta, { signal, cache: "no-store" })

        .then(function (respuesta) {

            // Comprobamos la respuesta del servidor
            if (!respuesta.ok) {

                throw new Error(
                    "Error HTTP " + respuesta.status + " en " + ruta
                );

            }

            // Convertimos la respuesta a JSON
            return respuesta.json();

        });

}


// Funcion para obtener las peliculas
function pedirPeliculas71(signal) {

    return leerJSON71("../../data/peliculas.json", signal)

        .then(function (peliculas) {

            // Comprobamos que recibimos un array
            if (!Array.isArray(peliculas)) {

                throw new Error(
                    "Se esperaba una lista de películas."
                );

            }

            return peliculas;

        });

}


// Funcion para mostrar las peliculas
function pintarCatalogo71(peliculas) {

    // Reutilizamos la funcion de catalogo.js
    mostrarPeliculas(peliculas);


    // Preparamos el mensaje con la cantidad de peliculas
    const mensaje = peliculas.length === 1
        ? "1 película cargada"
        : peliculas.length + " películas cargadas";


    // Actualizamos el contenido del HTML
    document.getElementById("totalCargadas").textContent =
        mensaje;


    // Mostramos el resultado por consola
    console.log(mensaje);

}
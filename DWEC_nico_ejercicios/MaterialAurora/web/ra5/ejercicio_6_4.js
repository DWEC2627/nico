// Ejercicio 6.4 - Filtros y ordenacion

"use strict";

// Guardamos los filtros y las casillas de generos del 5.7
const filtros64 = [genero57, orden57].concat(casillas57);

// Recorremos todos los filtros
for (const filtro of filtros64) {

    // Quitamos el evento anterior para no repetirlo
    filtro.onchange = null;

    // Actualizamos el catalogo cuando cambia un filtro
    filtro.addEventListener("change", mostrarCatalogo57);

}

// El ejercicio 6.2 ya muestra solo las disponibles
soloDisponibles57.onchange = null;
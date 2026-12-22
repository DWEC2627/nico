//refix
"use strict";

const catalogo56 = document.getElementById("catalogo");

// En el 6.2 la tarjeta y el botón están dentro del mismo div.
function obtenerTarjeta56(elemento) {

    if (elemento && elemento.classList.contains("ficha-alquiler")) {
        return elemento.firstElementChild;
    }

    return elemento;

}

function recorrerTarjetas56() {

    const primero = catalogo56?.firstElementChild;

    if (!primero) {

        console.log("El catálogo está vacío.");
        return;

    }

    const primera = obtenerTarjeta56(primero);
    const cuerpo = primera?.lastElementChild;

    if (!cuerpo || !cuerpo.classList.contains("card__body")) {
        return;
    }

    const titulo = cuerpo.firstElementChild;

    let estado = cuerpo.lastElementChild;

    // El 5.8 añade la sinopsis después de la disponibilidad.
    if (estado?.classList.contains("sinopsis")) {

        estado = estado.previousElementSibling;

    }

    const valoracion = estado?.previousElementSibling;

    if (titulo && valoracion) {

        console.log("Título de la primera tarjeta:", titulo.textContent);

        console.log("Párrafo de valoración:", valoracion.textContent);

    }

    // Buscamos la segunda tarjeta al nivel del catálogo.
    const segundo = primero.parentElement.children[1];

    const segunda = obtenerTarjeta56(segundo);

    if (segunda) {

        console.log("Segunda tarjeta:", segunda);

    } else {

        console.log("No hay una segunda tarjeta.");

    }

}

if (catalogo56) {

    recorrerTarjetas56();

    // Repetimos el recorrido al filtrar o cargar el JSON.
    const observador56 = new MutationObserver(recorrerTarjetas56);

    observador56.observe(catalogo56, {

        childList: true

    });

}

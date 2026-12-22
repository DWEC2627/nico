//refix
"use strict";

// Seleccionamos el catalogo
const catalogo61 = document.getElementById("catalogo");

// Seleccionamos el mensaje de las tarjetas
// Mantenemos la compatibilidad con el HTML anterior de RA6
const estado61 = document.getElementById("estadoTarjeta") ||
    document.getElementById("estado");

// Guardamos el mensaje inicial
const mensaje61 = "Pasa el ratón por una película";


// Funcion para resaltar la tarjeta
function resaltar61(evento) {

    // Obtenemos la tarjeta que ha generado el evento
    const tarjeta = evento.currentTarget;

    // Buscamos el titulo de la pelicula
    const titulo = tarjeta.querySelector("h3");

    // Comprobamos que exista el titulo
    if (titulo) {

        // Mostramos el nombre de la pelicula
        estado61.textContent = titulo.textContent;

        // Añadimos la clase para resaltar la tarjeta
        tarjeta.classList.add("resaltada");

    }

}


// Funcion para restaurar la tarjeta
function restaurar61(evento) {

    // Obtenemos la tarjeta seleccionada
    const tarjeta = evento.currentTarget;

    // Eliminamos la clase que resalta la tarjeta
    tarjeta.classList.remove("resaltada");

    // Recuperamos el mensaje inicial
    estado61.textContent = mensaje61;

}


// Funcion para activar los eventos de las tarjetas
function activarRaton61() {

    // Seleccionamos todas las tarjetas del catalogo
    const tarjetas = catalogo61.querySelectorAll(".card");

    // Mostramos el mensaje inicial
    estado61.textContent = mensaje61;


    // Recorremos las tarjetas
    for (const tarjeta of tarjetas) {

        // Eliminamos el resaltado anterior
        tarjeta.classList.remove("resaltada");

        // Permitimos seleccionar la tarjeta con el teclado
        tarjeta.tabIndex = 0;


        // Cuando el raton entra en la tarjeta
        tarjeta.addEventListener("mouseenter", resaltar61);


        // Cuando el raton sale de la tarjeta
        tarjeta.addEventListener("mouseleave", restaurar61);


        // Cuando seleccionamos la tarjeta con el teclado
        tarjeta.addEventListener("focus", resaltar61);


        // Cuando dejamos de seleccionar la tarjeta
        tarjeta.addEventListener("blur", restaurar61);

    }

}


// Activamos los eventos de las tarjetas iniciales
activarRaton61();


// Observamos los cambios que se producen en el catalogo
const observador61 = new MutationObserver(activarRaton61);


// Cuando se añaden o eliminan tarjetas
// volvemos a preparar los eventos
observador61.observe(catalogo61, {

    childList: true

});

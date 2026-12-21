"use strict";

// Ejercicio 6.2 - Alquiler de peliculas

// Guardamos las peliculas alquiladas
const alquiler62 = new Set();

// Seleccionamos los elementos del alquiler
const lista62 = document.getElementById("listaAlquiler");
const numero62 = document.getElementById("numeroAlquiler");
const total62 = document.getElementById("totalAlquiler");
const vaciar62 = document.getElementById("vaciarAlquiler");


// Reutilizamos los filtros del ejercicio 5.7
function mostrarDisponibles62() {

    soloDisponibles57.checked = true;

    mostrarCatalogo57();

}


// Creamos los botones de alquilar y devolver
function crearBoton62(texto, pelicula) {

    const boton = document.createElement("button");

    boton.type = "button";
    boton.className = "btn btn--secondary";
    boton.textContent = texto;

    boton.setAttribute(
        "aria-label",
        texto + " " + pelicula.titulo
    );

    return boton;
}


// Actualizamos la lista de peliculas alquiladas
function actualizarAlquiler62() {

    lista62.replaceChildren();

    let suma = 0;

    for (const pelicula of alquiler62) {

        // Creamos la tarjeta en miniatura
        const miniatura = document.createElement("article");

        miniatura.className = "card ficha-alquiler";

        // Añadimos el cartel de la pelicula
        const imagen = document.createElement("img");

        imagen.className = "card__poster";
        imagen.src = "../../" + pelicula.imagen;
        imagen.alt = pelicula.titulo;

        // Extra del ejercicio - Boton devolver
        const devolver = crearBoton62("Devolver", pelicula);

        devolver.addEventListener("click", function () {

            pelicula.disponible = true;

            alquiler62.delete(pelicula);

            actualizarAlquiler62();

        });

        miniatura.append(imagen, devolver);

        lista62.appendChild(miniatura);

        // Sumamos el precio de cada pelicula
        suma += pelicula.precio;

    }

    // Comprobamos si el alquiler esta vacio
    if (alquiler62.size === 0) {

        lista62.textContent =
            "Todavía no has seleccionado ninguna película.";

    }

    // Actualizamos el contador y el precio total
    numero62.textContent = alquiler62.size;

    total62.textContent =
        suma.toFixed(2).replace(".", ",") + " €";

    mostrarDisponibles62();

}


// Recorremos las tarjetas originales del ejercicio 5.7
for (let i = 0; i < tarjetas57.length; i++) {

    const pelicula = peliculasAurora[i];

    const boton = crearBoton62("Alquilar", pelicula);

    // Al pulsar el boton alquilamos la pelicula
    boton.addEventListener("click", function () {

        if (!pelicula.disponible) {

            return;

        }

        pelicula.disponible = false;

        alquiler62.add(pelicula);

        actualizarAlquiler62();

    });

    // Agrupamos la tarjeta y el boton
    // para mantener el efecto del ejercicio 5.8
    const grupo = document.createElement("div");

    grupo.className = "ficha-alquiler";

    grupo.append(tarjetas57[i], boton);

    tarjetas57[i] = grupo;

}


// Vaciamos todas las peliculas del alquiler
vaciar62.addEventListener("click", function () {

    for (const pelicula of alquiler62) {

        pelicula.disponible = true;

    }

    alquiler62.clear();

    actualizarAlquiler62();

});


// Mostramos solamente las peliculas disponibles
soloDisponibles57.disabled = true;


// Mantenemos la disponibilidad al limpiar los filtros
botonLimpiar57.addEventListener("click", mostrarDisponibles62);


// Mostramos el alquiler inicial
actualizarAlquiler62();
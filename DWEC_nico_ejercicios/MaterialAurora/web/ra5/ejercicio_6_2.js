//refix

"use strict";

// Guardamos las peliculas alquiladas evitando duplicados
const alquiler62 = new Set();

// Seleccionamos los elementos del alquiler
const lista62 = document.getElementById("listaAlquiler");
const numero62 = document.getElementById("numeroAlquiler");
const contador62 = document.getElementById("contadorAlquiler");
const total62 = document.getElementById("totalAlquiler");
const vaciar62 = document.getElementById("vaciarAlquiler");


// Funcion para crear los botones de alquilar y devolver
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


// Funcion para alquilar una pelicula
function alquilar62(pelicula) {

    // Comprobamos que este disponible y no este alquilada
    if (!pelicula.disponible || alquiler62.has(pelicula)) {

        return;

    }

    // Cambiamos la disponibilidad
    pelicula.disponible = false;

    // Añadimos la pelicula al alquiler
    alquiler62.add(pelicula);

    // Actualizamos el alquiler
    actualizarAlquiler62();

}


// Funcion para preparar los botones del catalogo
function prepararAlquiler62() {

    // Recorremos las tarjetas del ejercicio 5.7
    for (let i = 0; i < tarjetas57.length; i++) {

        const pelicula = peliculasAurora[i];

        // Creamos el boton de alquilar
        const boton = crearBoton62("Alquilar", pelicula);

        // Escuchamos el evento click
        boton.addEventListener("click", function () {

            alquilar62(pelicula);

        });

        // Agrupamos la tarjeta y el boton
        // para mantener el efecto del ejercicio 5.8
        const grupo = document.createElement("div");

        grupo.className = "ficha-alquiler";

        grupo.append(tarjetas57[i], boton);

        tarjetas57[i] = grupo;

    }

}


// Funcion para actualizar el alquiler
function actualizarAlquiler62() {

    // Limpiamos la lista anterior
    lista62.replaceChildren();

    // Guardamos el importe en centimos
    let centimos = 0;

    // Recorremos las peliculas alquiladas
    for (const pelicula of alquiler62) {

        // Creamos la tarjeta en miniatura
        const miniatura = document.createElement("article");

        miniatura.className = "card ficha-alquiler";

        // Añadimos el cartel de la pelicula
        const imagen = document.createElement("img");

        imagen.className = "card__poster";
        imagen.src = "../../" + pelicula.imagen;
        imagen.alt = pelicula.titulo;

        // Creamos el boton para devolver la pelicula
        const devolver = crearBoton62("Devolver", pelicula);

        // Escuchamos el evento click del boton devolver
        devolver.addEventListener("click", function () {

            // La pelicula vuelve a estar disponible
            pelicula.disponible = true;

            // Eliminamos la pelicula del alquiler
            alquiler62.delete(pelicula);

            // Actualizamos la lista y el importe
            actualizarAlquiler62();

        });

        // Añadimos la imagen y el boton a la miniatura
        miniatura.append(imagen, devolver);

        // Añadimos la miniatura a la lista
        lista62.appendChild(miniatura);

        // Sumamos el precio de cada pelicula
        centimos += Math.round(pelicula.precio * 100);

    }


    // Obtenemos la cantidad de peliculas alquiladas
    const cantidad = alquiler62.size;

    // Actualizamos el contador del apartado Mi alquiler
    numero62.textContent = cantidad;

    // Actualizamos el contador de la cabecera
    // Comprobamos que exista para mantener el HTML anterior
    if (contador62) {

        contador62.textContent = cantidad;

    }


    // Convertimos los centimos a euros
    total62.textContent =
        (centimos / 100).toFixed(2).replace(".", ",") + " €";


    // Desactivamos el boton si el alquiler esta vacio
    vaciar62.disabled = cantidad === 0;


    // Mostramos un mensaje si no hay peliculas
    if (cantidad === 0) {

        lista62.textContent =
            "Todavía no has seleccionado ninguna película.";

    }


    // Actualizamos el catalogo manteniendo los filtros
    mostrarCatalogo57();

}


// Evento para vaciar todo el alquiler
vaciar62.addEventListener("click", function () {

    // Recuperamos la disponibilidad de las peliculas
    for (const pelicula of alquiler62) {

        pelicula.disponible = true;

    }

    // Eliminamos todas las peliculas del alquiler
    alquiler62.clear();

    // Actualizamos el alquiler y el catalogo
    actualizarAlquiler62();

});


// Mantenemos la disponibilidad al limpiar los filtros
botonLimpiar57.addEventListener("click", function () {

    if (!soloDisponibles57.checked) {

        soloDisponibles57.checked = true;

        mostrarCatalogo57();

    }

});


// Mostramos solamente las peliculas disponibles
soloDisponibles57.checked = true;
soloDisponibles57.disabled = true;


// Preparamos los botones de alquiler
prepararAlquiler62();


// Mostramos el alquiler inicial
actualizarAlquiler62();
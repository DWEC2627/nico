//refix
"use strict";

const zonaCatalogo = document.getElementById("catalogo");
const agotadas = document.getElementById("agotadas");
const portada = document.querySelector(".portada");
const verDestacada = document.getElementById("verDestacada");
const dialogo = document.getElementById("dialogoPelicula");
const alquilarDetalle = document.getElementById("alquilarDetalle");


// Cerramos el diálogo de la película
document.getElementById("cerrarDialogo").onclick = function () {

    dialogo.close();

};


// Función para mostrar los datos de una película
function mostrarFicha(pelicula) {

    // Obtenemos la imagen del diálogo
    const imagen = document.getElementById("cartelDetalle");

    imagen.src = "../../" + pelicula.imagen;

    imagen.alt = "Cartel de " + pelicula.titulo;


    // Mostramos el título
    document.getElementById("tituloDetalle").textContent =
        pelicula.titulo;


    // Mostramos el director, año y género
    document.getElementById("datosDetalle").textContent =
        pelicula.director + " · " +
        pelicula.anio + " · " +
        pelicula.genero;


    // Mostramos la sinopsis
    document.getElementById("sinopsisDetalle").textContent =
        pelicula.sinopsis;


    // Preparamos el precio y la valoración
    const precio = pelicula.precio.toFixed(2).replace(".", ",");

    const nota = pelicula.valoracion.toFixed(1).replace(".", ",");


    document.getElementById("precioDetalle").textContent =
        precio + " € · " + nota + " ★";


    // Comprobamos la disponibilidad
    alquilarDetalle.disabled = !pelicula.disponible;


    alquilarDetalle.textContent = pelicula.disponible
        ? "Alquilar"
        : "No disponible";


    // Comprobamos si la película ya está alquilada
    if (alquiler62.has(pelicula)) {

        alquilarDetalle.textContent = "En tu alquiler";

    }


    // Reutilizamos la función del ejercicio 6.2
    alquilarDetalle.onclick = function () {

        if (alquilarDetalle.disabled) {

            return;

        }


        // Cerramos el diálogo
        dialogo.close();


        // Añadimos la película al alquiler
        alquilar62(pelicula);

    };


    // Abrimos el diálogo
    dialogo.showModal();

}


// Función para preparar las fichas de las películas
function prepararFichas() {

    // Limpiamos las películas agotadas anteriores
    agotadas.replaceChildren();

    agotadas57.clear();


    // Ocultamos inicialmente la película destacada
    portada.hidden = true;

    verDestacada.hidden = true;

    verDestacada.onclick = null;


    // Recorremos el array de películas
    for (let i = 0; i < peliculasAurora.length; i++) {

        const pelicula = peliculasAurora[i];


        // Creamos el botón para consultar la ficha
        const boton = document.createElement("button");

        boton.type = "button";

        boton.className = "ver-ficha";

        boton.textContent = pelicula.titulo;

        boton.setAttribute("aria-haspopup", "dialog");


        // Abrimos la ficha correspondiente
        boton.onclick = function () {

            mostrarFicha(pelicula);

        };


        // Recuperamos la película destacada del ejercicio 5.2
        if (pelicula.titulo === "Interstellar") {

            portada.hidden = false;

            verDestacada.hidden = false;

            verDestacada.onclick = boton.onclick;

        }


        // Las películas agotadas se pueden consultar
        // pero no se pueden alquilar

        if (!pelicula.disponible && !alquiler62.has(pelicula)) {

            // Creamos una imagen en miniatura
            const miniatura = document.createElement("img");

            miniatura.src = "../../" + pelicula.imagen;

            miniatura.alt = "";


            // Añadimos la imagen y el mensaje de disponibilidad
            boton.replaceChildren(
                miniatura,
                pelicula.titulo + " · No disponible"
            );


            // Añadimos la película al apartado de agotadas
            agotadas.appendChild(boton);


            // Guardamos la referencia para los filtros del 5.7
            agotadas57.set(pelicula, boton);

        } else {

            // Recuperamos el grupo creado en el ejercicio 6.2
            const grupo = tarjetas57[i];


            // Colocamos el título antes del botón Alquilar
            grupo.insertBefore(boton, grupo.lastElementChild);

        }

    }

}


// Comprobamos que los datos de la película sean válidos
function peliculaValida(p) {

    return p &&
        typeof p.titulo === "string" &&
        typeof p.director === "string" &&
        typeof p.genero === "string" &&
        typeof p.imagen === "string" &&
        typeof p.sinopsis === "string" &&
        Number.isInteger(p.anio) &&
        Number.isFinite(p.precio) &&
        Number.isFinite(p.valoracion) &&
        typeof p.disponible === "boolean";

}


// Función principal utilizada por los ejercicios de RA7
function mostrarPeliculas(nuevas) {

    // Comprobamos los datos recibidos del JSON
    if (!Array.isArray(nuevas) || !nuevas.every(peliculaValida)) {

        throw new Error("Los datos del catálogo no son válidos.");

    }


    // Cerramos el diálogo si estaba abierto
    if (dialogo.open) {

        dialogo.close();

    }


    // Guardamos las películas que tenemos alquiladas
    const anteriores = Array.from(alquiler62);


    // Copiamos los datos recibidos
    const copias = nuevas.map(function (pelicula) {

        const copia = { ...pelicula };


        // Si reutilizamos el array actual, el ejercicio 6.2
        // ya ha marcado estas películas como alquiladas

        if (alquiler62.has(pelicula)) {

            copia.disponible = true;

        }


        return copia;

    });


    // Actualizamos el array original del ejercicio 5.4
    peliculasAurora.length = 0;

    peliculasAurora.push(...copias);


    // Ejercicio 5.4 - Creamos las tarjetas
    dibujarTarjetas54();


    // Ejercicio 5.5 - Añadimos los carteles
    ponerCarteles55();


    // Guardamos las nuevas tarjetas del catálogo
    tarjetas57.length = 0;

    tarjetas57.push(...zonaCatalogo.children);


    // Ejercicio 5.7 - Preparamos los géneros y filtros
    prepararGeneros57();


    // Ejercicio 5.8 - Preparamos las sinopsis
    prepararCapas58();


    // Ejercicio 6.2 - Preparamos los botones de alquiler
    prepararAlquiler62();


    // Recuperamos las películas alquiladas
    alquiler62.clear();


    for (const anterior of anteriores) {

        // Cada película tiene una ruta de imagen diferente
        const pelicula = peliculasAurora.find(function (p) {

            return p.imagen === anterior.imagen;

        });


        // Recuperamos el alquiler si continúa disponible
        if (pelicula && pelicula.disponible) {

            pelicula.disponible = false;

            alquiler62.add(pelicula);

        }

    }


    // Preparamos las fichas y la película destacada
    prepararFichas();


    // Actualizamos los contadores, el importe y el catálogo
    actualizarAlquiler62();

}
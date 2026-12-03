"use strict";

// Ejercicio 5.8 - Catálogo con capas y efecto blur

// Recorremos las tarjetas creadas en los ejercicios anteriores
for (let i = 0; i < tarjetas57.length; i++) {

    const tarjeta = tarjetas57[i];
    const pelicula = peliculasAurora[i];

    // Añadimos la clase para aplicar los estilos CSS
    tarjeta.classList.add("tarjeta-interactiva");

    // Permitimos seleccionar la tarjeta con el teclado
    tarjeta.tabIndex = 0;

    // Indicamos que la tarjeta funciona como un botón
    tarjeta.setAttribute("role", "button");
    tarjeta.setAttribute("aria-expanded", "false");
    tarjeta.setAttribute(
        "aria-label",
        "Mostrar datos de " + pelicula.titulo
    );

    // Añadimos la sinopsis de cada película
    const sinopsis = document.createElement("p");

    sinopsis.className = "sinopsis";
    sinopsis.textContent = pelicula.sinopsis;

    // Añadimos la sinopsis dentro de la tarjeta
    tarjeta.lastElementChild.appendChild(sinopsis);

    // Al hacer clic mostramos u ocultamos los datos
    tarjeta.onclick = function () {

        const visible = tarjeta.classList.toggle("mostrar-datos");

        tarjeta.setAttribute(
            "aria-expanded",
            String(visible)
        );

        if (visible) {
            tarjeta.setAttribute(
                "aria-label",
                "Ocultar datos de " + pelicula.titulo
            );
        } else {
            tarjeta.setAttribute(
                "aria-label",
                "Mostrar datos de " + pelicula.titulo
            );
        }
    };

    // También funciona al pulsar Intro
    tarjeta.onkeydown = function (evento) {

        if (evento.key === "Enter") {

            evento.preventDefault();

            tarjeta.onclick();
        }
    };
}


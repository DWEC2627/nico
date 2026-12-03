"use strict";
// Al empezar vemos solo los carteles; un clic muestra/oculta los datos.
const catalogo58 = document.getElementById("catalogo");
for (let i = 0; i < tarjetas57.length; i++) {
    const tarjeta = tarjetas57[i];
    const pelicula = peliculasAurora[i];
    tarjeta.classList.add("tarjeta-interactiva");
    tarjeta.tabIndex = 0;
    tarjeta.setAttribute("role", "button");
    tarjeta.setAttribute("aria-expanded", "false");
    tarjeta.setAttribute("aria-label", "Mostrar datos de " + pelicula.titulo);

    // Al abrir la capa tambien aparece la sinopsis.
    const sinopsis = document.createElement("p");
    sinopsis.className = "sinopsis";
    sinopsis.textContent = pelicula.sinopsis;
    tarjeta.lastElementChild.appendChild(sinopsis);

    tarjeta.onclick = function () {
        const visible = tarjeta.classList.toggle("mostrar-datos");
        tarjeta.setAttribute("aria-expanded", String(visible));
        tarjeta.setAttribute("aria-label", (visible ? "Ocultar" : "Mostrar") + " datos de " + pelicula.titulo);
    };
    tarjeta.onkeydown = function (evento) {
        if (evento.key === "Enter") {
            evento.preventDefault();
            tarjeta.onclick();
        }
    };
}

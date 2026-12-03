"use strict";
// Ponemos las imagenes y las clases de disponibilidad.
const catalogo55 = document.getElementById("catalogo");
for (let i = 0; i < peliculasAurora.length; i++) {
    const pelicula = peliculasAurora[i];
    const tarjeta = catalogo55.children[i];
    tarjeta.classList.add(pelicula.disponible ? "disponible" : "agotada");

    const imagen = document.createElement("img");
    imagen.className = "card__poster";
    imagen.alt = "Cartel de " + pelicula.titulo;
    imagen.src = "../../" + pelicula.imagen;
    tarjeta.insertBefore(imagen, tarjeta.firstElementChild);

    const estado = tarjeta.lastElementChild.lastElementChild;
    estado.className = pelicula.disponible ? "badge" : "badge badge--off";
}

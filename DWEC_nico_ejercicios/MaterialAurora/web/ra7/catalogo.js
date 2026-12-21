"use strict";

// Reutilizamos las tarjetas de los ejercicios 5.4 y 5.5.
function mostrarPeliculas(peliculas) {
    const catalogo = document.getElementById("catalogo");
    catalogo.replaceChildren();

    for (const pelicula of peliculas) {
        const tarjeta = document.createElement("article");
        tarjeta.className = pelicula.disponible ? "card disponible" : "card agotada";

        const imagen = document.createElement("img");
        imagen.className = "card__poster";
        imagen.src = "../../" + pelicula.imagen;
        imagen.alt = "Cartel de " + pelicula.titulo;

        const cuerpo = document.createElement("div");
        cuerpo.className = "card__body";

        const titulo = document.createElement("h3");
        titulo.textContent = pelicula.titulo;
        cuerpo.appendChild(titulo);

        const datos = [
            "Director: " + pelicula.director,
            "Año: " + pelicula.anio,
            "Género: " + pelicula.genero,
            "Precio: " + pelicula.precio.toFixed(2).replace(".", ",") + " €",
            "Valoración: " + pelicula.valoracion.toFixed(1).replace(".", ",") + " ★"
        ];

        for (const dato of datos) {
            const parrafo = document.createElement("p");
            parrafo.textContent = dato;
            cuerpo.appendChild(parrafo);
        }

        const disponibilidad = document.createElement("p");
        disponibilidad.className = pelicula.disponible ? "badge" : "badge badge--off";
        disponibilidad.textContent = pelicula.disponible ? "Disponible" : "No disponible";

        cuerpo.appendChild(disponibilidad);
        tarjeta.append(imagen, cuerpo);
        catalogo.appendChild(tarjeta);
    }
}
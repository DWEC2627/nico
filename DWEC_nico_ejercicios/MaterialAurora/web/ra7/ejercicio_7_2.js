"use strict";

const aviso72 = document.querySelector(".hero__content p");
const titulo72 = document.querySelector(".hero h1");
const estado72 = document.getElementById("estado");

async function cargarCatalogo() {
    titulo72.textContent = "Catálogo de películas";
    aviso72.textContent = "Cargando catálogo...";
    estado72.textContent = "";

    try {
        // Esperamos la respuesta del servidor.
        const respuesta = await fetch("../../data/peliculas.json");

        if (!respuesta.ok) {
            throw new Error("Error HTTP " + respuesta.status);
        }

        // Convertimos el JSON y reutilizamos las tarjetas del 7.1.
        const peliculas = await respuesta.json();

        if (!Array.isArray(peliculas)) {
            throw new Error("Se esperaba una lista de películas.");
        }

        mostrarPeliculas(peliculas);

        if (peliculas.length === 0) {
            titulo72.textContent = "Catálogo vacío";
        }

        estado72.textContent = peliculas.length === 1
            ? "1 película cargada."
            : peliculas.length + " películas cargadas.";

        aviso72.textContent = "Catálogo cargado";

    } catch (error) {
        aviso72.textContent = "No se pudo cargar el catálogo.";
        console.error(error);
    }
}

cargarCatalogo();
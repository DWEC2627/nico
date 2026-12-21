"use strict";

const cargar74 = document.getElementById("btnCargar");
const cancelar74 = document.getElementById("btnCancelar");
const estado74 = document.getElementById("estado");
const catalogo74 = document.getElementById("catalogo");
let controlador74 = null;

// Estos botones solo se muestran en el 7.4.
document.getElementById("controles74").hidden = false;
document.querySelector(".hero h1").textContent = "Catálogo de películas";
estado74.textContent = "Esperando una petición.";

async function pedirPeliculas(signal) {
    const respuesta = await fetch("../../data/peliculas.json", {
        signal: signal,
        cache: "no-store"
    });

    if (!respuesta.ok) {
        throw new Error("Error HTTP " + respuesta.status);
    }

    const peliculas = await respuesta.json();

    // Añadimos #error a la URL para practicar la depuración.
    if (location.hash === "#error") {
        throw new Error("Error provocado en la promesa del 7.4");
    }

    if (!Array.isArray(peliculas)) {
        throw new Error("Se esperaba una lista de películas.");
    }

    return peliculas;
}

cargar74.addEventListener("click", async function () {
    if (controlador74) return;

    // Cada petición necesita un controlador nuevo.
    controlador74 = new AbortController();
    cargar74.disabled = true;
    cancelar74.disabled = false;
    estado74.textContent = "Cargando catálogo...";
    catalogo74.replaceChildren();

    try {
        const peliculas = await pedirPeliculas(controlador74.signal);
        mostrarPeliculas(peliculas);
        estado74.textContent = "Catálogo cargado";
    } catch (error) {
        if (error.name === "AbortError" || controlador74.signal.aborted) {
            estado74.textContent = "Carga cancelada.";
        } else {
            estado74.textContent = "No se pudo cargar el catálogo.";
            console.error(error);
        }
    } finally {
        controlador74 = null;
        cargar74.disabled = false;
        cancelar74.disabled = true;
    }
});

cancelar74.addEventListener("click", function () {
    if (controlador74) {
        controlador74.abort();
    }
});
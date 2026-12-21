"use strict";

const aviso73 = document.getElementById("aviso");
const estado73 = document.getElementById("estado");
const titulo73 = document.querySelector(".hero h1");

// Usamos la misma función para leer los dos archivos.
async function leerJSON(ruta) {
    const respuesta = await fetch(ruta);

    if (!respuesta.ok) {
        throw new Error("Error HTTP " + respuesta.status + " en " + ruta);
    }

    return respuesta.json();
}

async function cargarDatos() {
    titulo73.textContent = "Catálogo de películas";
    aviso73.textContent = "Cargando películas y configuración...";
    estado73.textContent = "";

    try {
        // Lanzamos las dos peticiones y esperamos a que terminen ambas.
        const [peliculas, configuracion] = await Promise.all([
            leerJSON("../../data/peliculas.json"),
            leerJSON("../../data/configuracion.json")
        ]);

        if (!Array.isArray(peliculas) || typeof configuracion?.nombre !== "string" ||
            configuracion.nombre.trim() === "") {
            throw new Error("Los datos recibidos no son válidos.");
        }

        mostrarPeliculas(peliculas);

        if (peliculas.length === 0) {
            titulo73.textContent = "Catálogo vacío";
        }

        const mensaje = peliculas.length === 1
            ? "1 película cargada"
            : peliculas.length + " películas cargadas";

        console.log(mensaje);
        console.log(configuracion.nombre);

        aviso73.textContent = mensaje;
        estado73.textContent = configuracion.nombre;

    } catch (error) {
        aviso73.textContent = "";
        estado73.textContent = "No se pudieron cargar los datos.";
        console.error(error);
    }
}

cargarDatos();
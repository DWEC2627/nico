"use strict";

const estado71 = document.getElementById("estado");

fetch("../../data/peliculas.json")
    .then(function (respuesta) {
        if (!respuesta.ok) {
            throw new Error("Error HTTP " + respuesta.status);
        }
        return respuesta.json();
    })
    .then(function (peliculas) {
        mostrarPeliculas(peliculas);

        if (peliculas.length > 0) {
            document.querySelector(".hero h1").textContent = "Catálogo de películas";
        }
        estado71.textContent = peliculas.length + " películas cargadas.";
    })
    .catch(function (error) {
        estado71.textContent = "No se pudo cargar el catálogo.";
        console.error(error);
    });
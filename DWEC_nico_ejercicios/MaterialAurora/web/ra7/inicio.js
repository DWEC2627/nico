"use strict";

// Si abrimos index.html directamente, empezamos por el 7.2.
const parametros = new URLSearchParams(window.location.search);
let activo = document.getElementById("enlace72");

for (const enlace of document.querySelectorAll(".nav a")) {
    const opcion = new URLSearchParams(enlace.search);

    if (opcion.get("ejercicio") === parametros.get("ejercicio")) {
        activo = enlace;
    }
}

activo.classList.remove("btn--secondary");
activo.setAttribute("aria-current", "page");

document.getElementById("ejercicioActual").textContent =
    "Unidad 7 · " + activo.textContent;

// El archivo sale del enlace seleccionado.
const script = document.createElement("script");

script.src = activo.dataset.js;

script.addEventListener("error", function () {
    document.getElementById("aviso").textContent =
        "No se pudo cargar el ejercicio.";
});

document.body.appendChild(script);
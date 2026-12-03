"use strict";
// Modifica la tarjeta que ya existe en el HTML.
const tarjeta52 = document.getElementById("peliculaDestacada");
setTimeout(function () {
    tarjeta52.querySelector("h3").textContent = "Interstellar - Edici\u00f3n destacada";
    tarjeta52.querySelector(".card__meta").textContent = "Director: Christopher Nolan";
    tarjeta52.style.maxWidth = "280px";

    const nuevoParrafo = document.createElement("p");
    nuevoParrafo.textContent = "Una aventura de ciencia ficci\u00f3n estrenada en 2014.";
    tarjeta52.querySelector(".card__body").appendChild(nuevoParrafo);
}, 3000);

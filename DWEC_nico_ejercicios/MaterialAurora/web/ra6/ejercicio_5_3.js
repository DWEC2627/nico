"use strict";
// Creamos desde JavaScript la primera tarjeta del catalogo.
const catalogo53 = document.getElementById("catalogo");
const tarjeta53 = document.createElement("article");
tarjeta53.className = "card";
const datos53 = ["Interstellar", "Ciencia ficci\u00f3n", "2014", "3,99 \u20ac", "4,8 \u2605"];
for (let i = 0; i < datos53.length; i++) {
    const parrafo = document.createElement("p");
    parrafo.textContent = datos53[i];
    tarjeta53.appendChild(parrafo);
}
catalogo53.appendChild(tarjeta53);

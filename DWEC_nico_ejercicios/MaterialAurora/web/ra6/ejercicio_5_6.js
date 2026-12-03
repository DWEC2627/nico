"use strict";
// Navegamos entre los elementos sin nuevos selectores.
const catalogo56 = document.getElementById("catalogo");
const primeraTarjeta56 = catalogo56.firstElementChild;
const tituloPrimera56 = primeraTarjeta56.lastElementChild.firstElementChild;
const valoracion56 = primeraTarjeta56.lastElementChild.lastElementChild.previousElementSibling;
const segundaTarjeta56 = primeraTarjeta56.parentElement.children[1];
console.log("Titulo de la primera tarjeta:", tituloPrimera56.textContent);
console.log("Parrafo de valoracion:", valoracion56.textContent);
console.log("Segunda tarjeta:", segundaTarjeta56);

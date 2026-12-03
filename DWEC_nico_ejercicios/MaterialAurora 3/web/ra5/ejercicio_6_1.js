"use strict";

// Ejercicio 6.1 - Eventos del ratón

// Seleccionamos el catálogo y el mensaje de estado
const catalogo = document.getElementById("catalogo");
const estado = document.getElementById("estado");

// Mensaje inicial
estado.textContent = "Pasa el ratón por una película";

// Obtenemos todas las tarjetas del catálogo
const tarjetas = catalogo.children;

// Recorremos las tarjetas
for (let i = 0; i < tarjetas.length; i++) {

    const tarjeta = tarjetas[i];

    // Obtenemos el título de la película
    const titulo = tarjeta.querySelector("h3").textContent;

    // Cuando el ratón entra en la tarjeta
    tarjeta.addEventListener("mouseenter", function () {

        // Mostramos el título
        estado.textContent = titulo;

        // Resaltamos el borde
        tarjeta.style.borderColor = "rgba(124, 92, 255, 0.8)";
        tarjeta.style.borderWidth = "3px";
        tarjeta.style.boxShadow = "0 0 0 3px rgba(124, 92, 255, 0.15)";
    });

    // Cuando el ratón sale de la tarjeta
    tarjeta.addEventListener("mouseleave", function () {

        // Restauramos el mensaje
        estado.textContent = "Pasa el ratón por una película";

        // Quitamos los estilos añadidos
        tarjeta.style.borderColor = "";
        tarjeta.style.borderWidth = "";
        tarjeta.style.boxShadow = "";
    });
}

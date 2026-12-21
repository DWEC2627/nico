// Ejercicio 6.3 - Busqueda interactiva

"use strict";

// Quitamos el evento anterior para no buscar dos veces
busqueda57.oninput = null;

// Actualizamos el catalogo mientras escribimos
busqueda57.addEventListener("input", mostrarCatalogo57);

// Indicamos los cambios en el numero de resultados
estado57.setAttribute("role", "status");
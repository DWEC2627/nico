"use strict";
// Cambia el mensaje despues de tres segundos.
const estado51 = document.getElementById("estado");
estado51.textContent = "10 pel\u00edculas disponibles";
setTimeout(function () {
    estado51.textContent = "Cat\u00e1logo actualizado";
}, 3000);

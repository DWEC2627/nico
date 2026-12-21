"use strict";

// Ejercicio 6.5 - Formulario de registro
const formulario65 = document.getElementById("formRegistro");
const nombre65 = document.getElementById("nombre");
const correo65 = document.getElementById("email");
const edad65 = document.getElementById("edad");
const mensaje65 = document.getElementById("mensajeRegistro");
const formatoCorreo65 = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Mostramos los errores en el párrafo del formulario.
formulario65.noValidate = true;
mensaje65.setAttribute("role", "status");

formulario65.addEventListener("submit", function (evento) {
    evento.preventDefault();

    if (nombre65.value.trim().length < 3) {
        mensaje65.textContent = "El nombre debe tener al menos 3 caracteres.";
    } else if (!correo65.validity.valid || !formatoCorreo65.test(correo65.value)) {
        mensaje65.textContent = "El correo introducido no tiene formato de email.";
    } else if (edad65.value === "" || edad65.valueAsNumber < 16) {
        mensaje65.textContent = "Debes tener al menos 16 años.";
    } else if (!edad65.validity.valid) {
        mensaje65.textContent = "Introduce una edad entera de 16 a 120 años.";
    } else {
        mensaje65.textContent = "Cuenta creada correctamente.";
    }
});
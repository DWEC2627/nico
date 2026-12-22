//refix
"use strict";

// Seleccionamos el formulario y sus elementos
const formulario65 = document.getElementById("formRegistro");
const nombre65 = document.getElementById("nombre");
const correo65 = formulario65.querySelector("input[type=email]");
const edad65 = document.getElementById("edad");
const mensaje65 = document.getElementById("mensajeRegistro");

// Expresion regular para comprobar el correo
const formatoCorreo65 = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Desactivamos la validacion automatica del navegador
formulario65.noValidate = true;

// Indicamos que el mensaje muestra informacion al usuario
mensaje65.setAttribute("role", "status");


// Funcion para limpiar los mensajes anteriores
function limpiarMensaje65() {

    mensaje65.textContent = "";

    // Recorremos los campos del formulario
    for (const campo of [nombre65, correo65, edad65]) {

        campo.removeAttribute("aria-invalid");
        campo.removeAttribute("aria-describedby");

    }

}


// Funcion para mostrar los errores
function mostrarError65(campo, texto) {

    // Mostramos el mensaje de error
    mensaje65.textContent = texto;

    // Indicamos que el campo contiene un error
    campo.setAttribute("aria-invalid", "true");
    campo.setAttribute("aria-describedby", "mensajeRegistro");

    // Colocamos el cursor en el campo incorrecto
    campo.focus();

}


// Cuando el usuario modifica un campo limpiamos el mensaje
formulario65.addEventListener("input", limpiarMensaje65);


// Escuchamos el evento submit del formulario
formulario65.addEventListener("submit", function (evento) {

    // Evitamos que se recargue la pagina
    evento.preventDefault();

    // Limpiamos los mensajes anteriores
    limpiarMensaje65();


    // Comprobamos el nombre
    if (nombre65.value.trim().length < 3) {

        mostrarError65(
            nombre65,
            "El nombre debe tener al menos 3 caracteres."
        );

    }

    // Comprobamos el formato del correo
    else if (
        !correo65.validity.valid ||
        !formatoCorreo65.test(correo65.value)
    ) {

        mostrarError65(
            correo65,
            "El correo introducido no tiene formato de email."
        );

    }

    // Comprobamos la edad minima
    else if (
        edad65.value === "" ||
        edad65.valueAsNumber < 16
    ) {

        mostrarError65(
            edad65,
            "Debes tener al menos 16 años."
        );

    }

    // Comprobamos que la edad sea valida
    else if (!edad65.validity.valid) {

        mostrarError65(
            edad65,
            "Introduce una edad entera de 16 a 120 años."
        );

    }

    // Si todos los datos son correctos
    else {

        mensaje65.textContent =
            "Cuenta creada correctamente.";

    }

});
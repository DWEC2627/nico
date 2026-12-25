//refix
"use strict";

// Seleccionamos los botones de carga
const cargar74 = document.getElementById("btnCargar");

const cancelar74 = document.getElementById("btnCancelar");


// Seleccionamos el desplegable y el mensaje de ayuda
const modo74 = document.getElementById("modoCarga");

const ayuda74 = document.getElementById("ayudaCarga");


// Guardamos el controlador de la peticion
let controlador74 = null;


// Mensajes de ayuda para los modos de carga
const mensajes74 = {

    normal: "",

    lenta: "Pulsa Cargar catálogo y cancela antes de 5 segundos.",

    error: "Pulsa Cargar catálogo para simular el error. Después vuelve a Normal."

};


// Evento del desplegable
modo74.addEventListener("change", function () {

    // Actualizamos el mensaje de ayuda
    ayuda74.textContent = mensajes74[modo74.value];


    // Ocultamos el mensaje en el modo normal
    ayuda74.hidden = modo74.value === "normal";

});


// Funcion para probar los diferentes modos de carga
async function probarCarga74(signal, modo) {

    // Comprobamos si se ha cancelado la peticion
    if (signal.aborted) {

        throw signal.reason;

    }


    // Provocamos un error para practicar la depuracion
    if (modo === "error" || location.hash === "#error") {

        throw new Error(
            "Error provocado en la promesa del 7.4"
        );

    }


    // Simulamos una carga lenta de cinco segundos
    if (modo === "lenta") {

        await new Promise(function (resolver, rechazar) {

            // Esperamos cinco segundos
            const espera = setTimeout(resolver, 5000);


            // Escuchamos la cancelacion de la peticion
            signal.addEventListener("abort", function () {

                // Cancelamos el temporizador
                clearTimeout(espera);


                // Rechazamos la promesa
                rechazar(signal.reason);

            }, { once: true });

        });

    }

}


// Funcion para iniciar la carga
async function iniciarCarga74() {

    // Evitamos iniciar dos cargas al mismo tiempo
    if (controlador74) {

        return;

    }


    // Creamos un nuevo controlador
    controlador74 = new AbortController();


    // Actualizamos los botones
    cargar74.disabled = true;

    cancelar74.disabled = false;

    modo74.disabled = true;


    try {

        // Reutilizamos la funcion del ejercicio 7.2
        await cargarCatalogo72(
            controlador74,
            modo74.value
        );

    } finally {

        // Reiniciamos el controlador
        controlador74 = null;


        // Recuperamos el estado inicial de los botones
        cargar74.disabled = false;

        cancelar74.disabled = true;

        modo74.disabled = false;

    }

}


// Evento del boton cargar
cargar74.addEventListener("click", iniciarCarga74);


// Evento del boton cancelar
cancelar74.addEventListener("click", function () {

    // Comprobamos que exista una peticion activa
    if (controlador74) {

        controlador74.abort();

    }

});


// Quitamos las tarjetas de ejemplo del ejercicio 5.4
// solamente al iniciar la pagina

mostrarPeliculas([]);

document.getElementById("estadoResultados").textContent = "";


// Realizamos la primera carga del catalogo
iniciarCarga74();
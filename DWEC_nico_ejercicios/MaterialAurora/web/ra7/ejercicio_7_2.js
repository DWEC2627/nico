//refix
"use strict";

// Comprobamos si el catalogo se ha cargado anteriormente
let cargado72 = false;


// Funcion para actualizar los mensajes de estado
function mostrarEstado72(mensaje) {

    document.getElementById("estado").textContent =
        mensaje;

    document.getElementById("estadoCarga").textContent =
        mensaje;

}


// Funcion asincrona para cargar el catalogo
async function cargarCatalogo72(controlador, modo) {

    // Obtenemos la señal del controlador
    const signal = controlador.signal;


    // Mostramos el mensaje inicial
    mostrarEstado72("Cargando catálogo...");


    // Indicamos que estamos cargando el contenido
    zonaCatalogo.setAttribute("aria-busy", "true");


    try {

        // Esperamos los datos del ejercicio 7.3
        const [peliculas, configuracion] =
            await cargarDatos73(signal);


        // Comprobamos el modo de carga del ejercicio 7.4
        await probarCarga74(signal, modo);


        // Mostramos las peliculas
        pintarCatalogo71(peliculas);


        // Mostramos la configuracion
        mostrarConfiguracion73(configuracion);


        // Guardamos que la carga se ha realizado correctamente
        cargado72 = true;


        // Actualizamos el titulo principal
        document.getElementById("tituloInicio").textContent =
            peliculas.length
                ? "Catálogo de películas"
                : "Catálogo vacío";


        // Actualizamos el mensaje de estado
        mostrarEstado72(
            peliculas.length
                ? "Catálogo cargado"
                : "Catálogo vacío"
        );

    } catch (error) {

        // Comprobamos si hemos cancelado la peticion
        if (signal.aborted) {

            mostrarEstado72("Carga cancelada.");

        } else {

            // Cancelamos la otra peticion si sigue pendiente
            controlador.abort();


            // Comprobamos si se ha abierto el HTML directamente
            mostrarEstado72(
                location.protocol === "file:"
                    ? "Abre la página con Live Server para cargar los JSON."
                    : "No se pudo cargar el catálogo."
            );


            // Mostramos el error por consola
            console.error(error);

        }


        // Conservamos los datos anteriores si ya estaban cargados
        if (!cargado72) {

            document.getElementById("totalCargadas").textContent =
                "Sin datos";

            document.getElementById("resultadoConfiguracion").textContent =
                "Sin datos";

        }

    } finally {

        // Finalizamos el estado de carga
        zonaCatalogo.setAttribute("aria-busy", "false");

    }

}
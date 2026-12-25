//refix
"use strict";

// Funcion para cargar los dos archivos JSON
async function cargarDatos73(signal) {

    // Realizamos las dos peticiones al mismo tiempo
    const [peliculas, configuracion] = await Promise.all([

        pedirPeliculas71(signal),

        leerJSON71("../../data/configuracion.json", signal)

    ]);


    // Comprobamos que exista el nombre del videoclub
    if (
        typeof configuracion?.nombre !== "string" ||
        !configuracion.nombre.trim()
    ) {

        throw new Error(
            "Falta el nombre del videoclub."
        );

    }


    // Comprobamos el formato de la moneda
    if (
        configuracion.moneda != null &&
        typeof configuracion.moneda !== "string"
    ) {

        throw new Error(
            "La moneda no es válida."
        );

    }


    // Devolvemos los datos obtenidos
    return [peliculas, configuracion];

}


// Funcion para mostrar la configuracion del videoclub
function mostrarConfiguracion73(configuracion) {

    // Obtenemos el nombre del videoclub
    const nombre = configuracion.nombre.trim();


    // Utilizamos euros si no se ha indicado otra moneda
    const moneda = configuracion.moneda?.trim() || "EUR";


    // Actualizamos el nombre de la cabecera
    document.getElementById("marca").textContent =
        nombre;


    // Mostramos el nombre y la moneda
    document.getElementById("resultadoConfiguracion").textContent =
        nombre + " · " + moneda;


    // Mostramos el nombre por consola
    console.log(nombre);

}
//refix
"use strict";

const catalogo57 = document.getElementById("catalogo");
const estado57 = document.getElementById("estadoResultados");
const busqueda57 = document.getElementById("busqueda");
const genero57 = document.getElementById("genero");
const orden57 = document.getElementById("orden");
const soloDisponibles57 = document.getElementById("soloDisponibles");
const formulario57 = document.getElementById("buscar");
const zonaFiltros57 = document.querySelector(".filters");

// Guardamos las tarjetas en el orden original del array
const tarjetas57 = Array.from(catalogo57.children);

// Guardamos los avisos de películas agotadas de RA7
const agotadas57 = new Map();

// Añadimos la opción de ordenar por año
orden57.add(new Option("Año más reciente", "anioDesc"));

// Creamos el grupo de casillas de géneros
const grupoGeneros57 = document.createElement("fieldset");
grupoGeneros57.className = "generos-multiples";
const tituloGeneros57 = document.createElement("legend");
tituloGeneros57.textContent = "Puedes seleccionar varios géneros";
const casillas57 = [];
zonaFiltros57.appendChild(grupoGeneros57);

// Función para obtener los géneros seleccionados
function generosMarcados57() {

    return casillas57
        .filter(casilla => casilla.checked)
        .map(casilla => casilla.value);

}


// Función para preparar los géneros del catálogo
function prepararGeneros57() {

    // Guardamos los filtros seleccionados
    const anterior = genero57.value;
    const marcados = generosMarcados57();
    // Utilizamos Set para evitar géneros repetidos
    const generos = new Set();


    for (const pelicula of peliculasAurora) {

        generos.add(pelicula.genero);

    }


    // Limpiamos las opciones anteriores
    genero57.replaceChildren(new Option("Todos", ""));

    grupoGeneros57.replaceChildren(tituloGeneros57);

    casillas57.length = 0;


    // Creamos los géneros ordenados alfabéticamente
    for (const genero of Array.from(generos).sort()) {

        // Añadimos el género al desplegable
        genero57.add(new Option(genero, genero));


        // Creamos la etiqueta y la casilla
        const etiqueta = document.createElement("label");
        const casilla = document.createElement("input");
        casilla.type = "checkbox";
        casilla.value = genero;


        // Recuperamos las casillas seleccionadas
        casilla.checked = marcados.includes(genero);


        // Añadimos la casilla al grupo
        etiqueta.append(casilla, " " + genero);
        grupoGeneros57.appendChild(etiqueta);
        casillas57.push(casilla);

    }


    // Recuperamos el género anterior si sigue existiendo
    genero57.value = generos.has(anterior) ? anterior : "";


    // Ocultamos el grupo si no hay géneros
    grupoGeneros57.hidden = generos.size === 0;

}


// Preparamos los géneros iniciales
prepararGeneros57();


// Creamos el contenedor de los botones
const acciones57 = document.createElement("div");

acciones57.className = "acciones-busqueda";


// Creamos el botón Buscar
const botonBuscar57 = document.createElement("button");

botonBuscar57.type = "button";
botonBuscar57.className = "btn";
botonBuscar57.textContent = "Buscar";


// Creamos el botón Limpiar
const botonLimpiar57 = document.createElement("button");

botonLimpiar57.type = "button";
botonLimpiar57.className = "btn btn--secondary";
botonLimpiar57.textContent = "Limpiar";


// Añadimos los botones al HTML
acciones57.append(botonBuscar57, botonLimpiar57);
zonaFiltros57.appendChild(acciones57);


// Función para ordenar las películas filtradas
function ordenarPeliculas57(peliculas) {

    switch (orden57.value) {

        case "titulo":

            peliculas.sort((a, b) =>
                a.titulo.localeCompare(b.titulo, "es")
            );

            break;


        case "anioDesc":

            peliculas.sort((a, b) => b.anio - a.anio);

            break;


        case "valoracionDesc":

            peliculas.sort((a, b) =>
                b.valoracion - a.valoracion
            );

            break;


        case "precioAsc":

            peliculas.sort((a, b) => a.precio - b.precio);

            break;


        case "precioDesc":

            peliculas.sort((a, b) => b.precio - a.precio);

            break;

    }

}


// Función para actualizar el mensaje de resultados
function actualizarEstado57(coincidencias, cantidad) {

    const total = peliculasAurora.length;


    // Comprobamos si el catálogo está vacío
    if (total === 0) {

        estado57.textContent = "El catálogo está vacío.";

    }


    // Mostramos el número de resultados
    else if (cantidad > 0) {

        estado57.textContent =
            "Mostrando " + cantidad + " de " + total + " películas.";

    }


    // Comprobamos si la búsqueda tiene coincidencias
    else if (coincidencias.length === 0) {

        estado57.textContent =
            "No hay resultados. Prueba otro título o pulsa Limpiar.";

    }


    // Comprobamos si las películas ya están alquiladas
    else if (
        typeof alquiler62 !== "undefined" &&
        coincidencias.every(pelicula => alquiler62.has(pelicula))
    ) {

        const numero = coincidencias.length;


        const mensaje = numero === 1
            ? "La película que buscas ya está en Mi alquiler."
            : "Las " + numero +
              " películas que coinciden ya están en Mi alquiler.";


        // Comprobamos si quedan películas disponibles
        estado57.textContent = mensaje + (
            peliculasAurora.some(p => p.disponible)
                ? " Pulsa Limpiar para ver otros títulos."
                : " Devuelve una película para volver a verla aquí."
        );

    }


    // Las películas existen pero no están disponibles
    else {

        estado57.textContent =
            "No hay películas disponibles con estos filtros.";

    }

}


// Función principal para mostrar el catálogo
function mostrarCatalogo57() {

    // Obtenemos el texto de búsqueda
    const texto = busqueda57.value.trim().toLowerCase();


    // Obtenemos los géneros seleccionados
    const elegidos = generosMarcados57();


    // Filtramos las películas
    const coincidencias = peliculasAurora.filter(function (pelicula) {

        // Comprobamos el título
        const tituloOK =
            pelicula.titulo.toLowerCase().includes(texto);


        // Comprobamos el género del desplegable
        const generoOK =
            genero57.value === "" ||
            genero57.value === pelicula.genero;


        // Comprobamos las casillas de géneros
        const variosOK =
            elegidos.length === 0 ||
            elegidos.includes(pelicula.genero);


        return tituloOK && generoOK && variosOK;

    });


    // Filtramos según la disponibilidad
    const filtradas = coincidencias.filter(function (pelicula) {

        return !soloDisponibles57.checked || pelicula.disponible;

    });


    // Actualizamos los avisos de películas agotadas
    for (const [pelicula, aviso] of agotadas57) {

        aviso.hidden = !coincidencias.includes(pelicula);

    }


    // Ordenamos las películas
    ordenarPeliculas57(filtradas);


    // Limpiamos el catálogo anterior
    catalogo57.textContent = "";


    // Reutilizamos las tarjetas para mantener sus eventos
    for (const pelicula of filtradas) {

        const indice = peliculasAurora.indexOf(pelicula);

        catalogo57.appendChild(tarjetas57[indice]);

    }


    // Actualizamos el mensaje de resultados
    actualizarEstado57(coincidencias, filtradas.length);

}


// Evento del botón Buscar
botonBuscar57.onclick = mostrarCatalogo57;


// Evento del botón Limpiar
botonLimpiar57.onclick = function () {

    // Restablecemos los filtros
    busqueda57.value = "";
    genero57.value = "";
    orden57.value = "titulo";


    // Respetamos la disponibilidad del ejercicio 6.2
    soloDisponibles57.checked = soloDisponibles57.disabled;


    // Desmarcamos todas las casillas de géneros
    for (const casilla of casillas57) {

        casilla.checked = false;

    }


    // Actualizamos el catálogo
    mostrarCatalogo57();

};


// En RA7 el buscador está dentro de un formulario
if (formulario57) {

    formulario57.onsubmit = function (evento) {

        // Evitamos que se recargue la página
        evento.preventDefault();

        mostrarCatalogo57();

    };

}


// Eventos de los filtros
// Los ejercicios 6.3 y 6.4 sustituyen estos eventos

busqueda57.oninput = mostrarCatalogo57;
genero57.onchange = mostrarCatalogo57;
orden57.onchange = mostrarCatalogo57;
soloDisponibles57.onchange = mostrarCatalogo57;

grupoGeneros57.onchange = mostrarCatalogo57;


// Mostramos el catálogo inicial
mostrarCatalogo57();
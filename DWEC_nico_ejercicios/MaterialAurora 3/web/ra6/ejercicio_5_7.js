"use strict";
// Creamos los filtros extra y los botones sin modificar el HTML.
const catalogo57 = document.getElementById("catalogo");
const estado57 = document.getElementById("estadoResultados");
const busqueda57 = document.getElementById("busqueda");
const genero57 = document.getElementById("genero");
const orden57 = document.getElementById("orden");
const soloDisponibles57 = document.getElementById("soloDisponibles");
const zonaFiltros57 = document.querySelector(".filters");
const tarjetas57 = Array.from(catalogo57.children);

// El HTML original no incluye ordenar por anio.
const opcionAnio57 = document.createElement("option");
opcionAnio57.value = "anioDesc";
opcionAnio57.textContent = "A\u00f1o m\u00e1s reciente";
orden57.appendChild(opcionAnio57);

// El ejercicio pide seleccionar varios generos con checkboxes.
const grupoGeneros57 = document.createElement("fieldset");
grupoGeneros57.className = "generos-multiples";
const tituloGeneros57 = document.createElement("legend");
tituloGeneros57.textContent = "Puedes seleccionar varios g\u00e9neros";
grupoGeneros57.appendChild(tituloGeneros57);
const listaGeneros57 = [];
for (let i = 0; i < peliculasAurora.length; i++) {
    if (!listaGeneros57.includes(peliculasAurora[i].genero)) {
        listaGeneros57.push(peliculasAurora[i].genero);
    }
}
listaGeneros57.sort();
const casillas57 = [];
for (let i = 0; i < listaGeneros57.length; i++) {
    const etiqueta = document.createElement("label");
    const casilla = document.createElement("input");
    casilla.type = "checkbox";
    casilla.value = listaGeneros57[i];
    etiqueta.appendChild(casilla);
    etiqueta.appendChild(document.createTextNode(" " + listaGeneros57[i]));
    grupoGeneros57.appendChild(etiqueta);
    casillas57.push(casilla);
}
zonaFiltros57.appendChild(grupoGeneros57);

const acciones57 = document.createElement("div");
acciones57.className = "acciones-busqueda";
const botonBuscar57 = document.createElement("button");
botonBuscar57.textContent = "Buscar";
botonBuscar57.className = "btn";
botonBuscar57.type = "button";
const botonLimpiar57 = document.createElement("button");
botonLimpiar57.textContent = "Limpiar";
botonLimpiar57.className = "btn btn--secondary";
botonLimpiar57.type = "button";
acciones57.appendChild(botonBuscar57);
acciones57.appendChild(botonLimpiar57);
zonaFiltros57.appendChild(acciones57);

function mostrarCatalogo57() {
    const texto = busqueda57.value.trim().toLowerCase();
    const elegidos = [];
    for (let i = 0; i < casillas57.length; i++) {
        if (casillas57[i].checked) {
            elegidos.push(casillas57[i].value);
        }
    }
    const filtradas = peliculasAurora.filter(function (p) {
        const tituloOK = p.titulo.toLowerCase().includes(texto);
        const generoOK = genero57.value === "" || genero57.value === p.genero;
        const variosOK = elegidos.length === 0 || elegidos.includes(p.genero);
        const disponibleOK = !soloDisponibles57.checked || p.disponible;
        return tituloOK && generoOK && variosOK && disponibleOK;
    });
    switch (orden57.value) {
        case "titulo":
            filtradas.sort(function (a, b) {
                return a.titulo.localeCompare(b.titulo, "es");
            });
            break;
        case "anioDesc":
            filtradas.sort(function (a, b) {
                return b.anio - a.anio;
            });
            break;
        case "valoracionDesc":
            filtradas.sort(function (a, b) {
                return b.valoracion - a.valoracion;
            });
            break;
        case "precioAsc":
            filtradas.sort(function (a, b) {
                return a.precio - b.precio;
            });
            break;
        case "precioDesc":
            filtradas.sort(function (a, b) {
                return b.precio - a.precio;
            });
            break;
    }
    catalogo57.textContent = "";
    for (let i = 0; i < filtradas.length; i++) {
        const indice = peliculasAurora.indexOf(filtradas[i]);
        catalogo57.appendChild(tarjetas57[indice]);
    }
    estado57.textContent = "Mostrando " + filtradas.length + " de " + peliculasAurora.length + " pel\u00edculas.";
}

// Los botones tienen onclick, como pide Sergio.
botonBuscar57.onclick = mostrarCatalogo57;
botonLimpiar57.onclick = function () {
    busqueda57.value = "";
    genero57.value = "";
    orden57.value = "titulo";
    soloDisponibles57.checked = false;
    for (let i = 0; i < casillas57.length; i++) {
        casillas57[i].checked = false;
    }
    mostrarCatalogo57();
};

busqueda57.oninput = mostrarCatalogo57;
genero57.onchange = mostrarCatalogo57;
orden57.onchange = mostrarCatalogo57;
soloDisponibles57.onchange = mostrarCatalogo57;
for (let i = 0; i < casillas57.length; i++) {
    casillas57[i].onchange = mostrarCatalogo57;
}
mostrarCatalogo57();

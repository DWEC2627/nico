
// Integrador 1 - Buscador

const botonBuscar = document.querySelector("#buscador button");
const estadoBusqueda = document.getElementById("estadoBusqueda");
const resultadosBusqueda = document.getElementById("resultadosBusqueda");

// Buscamos por titulo y genero
botonBuscar.onclick = function () {

    const tituloTexto = prompt("Introduce el titulo de la pelicula:");
    if (tituloTexto === null) return;

    const generoTexto = prompt("Introduce el genero:");
    if (generoTexto === null) return;

    const titulo = tituloTexto.trim().toLowerCase();
    const genero = generoTexto.trim().toLowerCase();

    const resultados = peliculasIntegradoras.filter(function (pelicula) {
        return pelicula.titulo.toLowerCase().includes(titulo) &&
               pelicula.genero.toLowerCase().includes(genero);
    });

    estadoBusqueda.innerHTML = "Peliculas encontradas: " + resultados.length;

    resultadosBusqueda.innerHTML = "";

    if (resultados.length === 0) {
        resultadosBusqueda.innerHTML = "No se encontraron peliculas.";
    } else {
        for (const pelicula of resultados) {
            resultadosBusqueda.innerHTML += pelicula.titulo +
                " - " + pelicula.genero + "<br>";
        }
    }
};

// Mostramos el ancho de la ventana
function mostrarAnchoBusqueda() {
    document.getElementById("anchoVentanaBusqueda").innerHTML =
        "Ancho de la ventana: " + window.innerWidth + " px";
}

window.addEventListener("resize", mostrarAnchoBusqueda);
mostrarAnchoBusqueda();


// Integrador 3 - Mejor duo de peliculas

const botonPromocion = document.querySelector("#promocion button");
const resultadoPromocion = document.getElementById("resultadoPromocion");

botonPromocion.onclick = function () {

    let mejor1 = null;
    let mejor2 = null;
    let mejorNota = 0;
    let mejorPrecio = Infinity;

    // Comprobamos todas las parejas
    for (let i = 0; i < peliculasIntegradoras.length; i++) {

        for (let j = i + 1; j < peliculasIntegradoras.length; j++) {

            const pelicula1 = peliculasIntegradoras[i];
            const pelicula2 = peliculasIntegradoras[j];

            const precio = pelicula1.precio + pelicula2.precio;
            const nota = pelicula1.valoracion + pelicula2.valoracion;

            if (pelicula1.disponible && pelicula2.disponible && precio <= 6) {

                if (nota > mejorNota ||
                    (nota === mejorNota && precio < mejorPrecio)) {

                    mejor1 = pelicula1;
                    mejor2 = pelicula2;
                    mejorNota = nota;
                    mejorPrecio = precio;
                }
            }
        }
    }

    if (mejor1 === null) {
        resultadoPromocion.innerHTML = "No hay ninguna pareja disponible.";
    } else {
        resultadoPromocion.innerHTML =
            mejor1.titulo + " + " + mejor2.titulo +
            "<br>Precio: " + mejorPrecio.toFixed(2) + " €" +
            "<br>Valoracion conjunta: " + mejorNota.toFixed(1);
    }
};

function mostrarAnchoPromocion() {
    document.getElementById("anchoVentanaPromocion").innerHTML =
        "Ancho de la ventana: " + window.innerWidth + " px";
}

window.addEventListener("resize", mostrarAnchoPromocion);
mostrarAnchoPromocion();


// Integrador 2 - Alquiler con presupuesto

const botonesAlquiler = document.querySelectorAll("#alquiler button");
const botonAnadir = botonesAlquiler[0];
const botonVaciar = botonesAlquiler[1];

const mensajeAlquiler = document.getElementById("mensajeAlquiler");
const listaAlquiler = document.getElementById("listaAlquiler");

const presupuesto = 7;
const carrito = [];

// Calculamos lo que llevamos gastado
function calcularTotal() {
    let total = 0;

    for (const pelicula of carrito) {
        total += pelicula.precio;
    }

    return total;
}

// Actualizamos los datos de la pagina
function mostrarAlquiler() {

    const total = calcularTotal();

    document.getElementById("numeroAlquiler").innerHTML = carrito.length;
    document.getElementById("totalAlquiler").innerHTML =
        total.toFixed(2).replace(".", ",") + " €";

    document.getElementById("restanteAlquiler").innerHTML =
        (presupuesto - total).toFixed(2).replace(".", ",") + " €";

    listaAlquiler.innerHTML = "";

    if (carrito.length === 0) {
        listaAlquiler.innerHTML = "Todavia no has seleccionado ninguna pelicula.";
    } else {
        for (const pelicula of carrito) {
            listaAlquiler.innerHTML += pelicula.titulo +
                " - " + pelicula.precio.toFixed(2) + " €<br>";
        }
    }
}

// Anadir una pelicula
botonAnadir.onclick = function () {

    const nombre = prompt("Escribe el titulo completo:");

    if (nombre === null || nombre.trim() === "") return;

    const pelicula = peliculasIntegradoras.find(function (p) {
        return p.titulo.toLowerCase() === nombre.trim().toLowerCase();
    });

    if (pelicula === undefined) {
        mensajeAlquiler.innerHTML = "No se ha encontrado la pelicula.";
        return;
    }

    if (!pelicula.disponible) {
        mensajeAlquiler.innerHTML = "La pelicula no esta disponible.";
        return;
    }

    if (carrito.some(p => p.titulo === pelicula.titulo)) {
        mensajeAlquiler.innerHTML = "Ya has anadido esta pelicula.";
        return;
    }

    if (calcularTotal() + pelicula.precio > presupuesto) {
        mensajeAlquiler.innerHTML = "No tienes presupuesto suficiente.";
        return;
    }

    carrito.push(pelicula);

    mensajeAlquiler.innerHTML = "Pelicula anadida correctamente.";
    mostrarAlquiler();
};

// Vaciar el alquiler
botonVaciar.onclick = function () {
    carrito.length = 0;
    mensajeAlquiler.innerHTML = "Alquiler vaciado.";
    mostrarAlquiler();
};

function mostrarAnchoAlquiler() {
    document.getElementById("anchoVentanaAlquiler").innerHTML =
        "Ancho de la ventana: " + window.innerWidth + " px";
}

window.addEventListener("resize", mostrarAnchoAlquiler);

mostrarAnchoAlquiler();
mostrarAlquiler();

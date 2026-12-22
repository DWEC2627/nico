//refix
"use strict";

// Seleccionamos el contenedor del catalogo
const catalogo55 = document.getElementById("catalogo");


// Funcion para añadir los carteles y la disponibilidad
function ponerCarteles55() {

    // Seleccionamos todas las tarjetas del catalogo
    const tarjetas = catalogo55.querySelectorAll(".card");


    // Recorremos las tarjetas
    for (const tarjeta of tarjetas) {

        // Obtenemos el titulo de la pelicula
        const titulo = tarjeta.querySelector("h3");

        // Obtenemos el contenedor de los datos
        const cuerpo = tarjeta.querySelector(".card__body");


        // Comprobamos que la tarjeta tenga los elementos necesarios
        if (!titulo || !cuerpo) {

            continue;

        }


        // Buscamos la pelicula correspondiente en el array
        // utilizando el titulo de la tarjeta

        const pelicula = peliculasAurora.find(function (p) {

            return p.titulo === titulo.textContent.trim();

        });


        // Si no encontramos la pelicula pasamos a la siguiente
        if (!pelicula) {

            continue;

        }


        // Comprobamos si la tarjeta ya tiene una imagen
        let imagen = tarjeta.querySelector(".card__poster");


        // Si no existe creamos el cartel
        if (!imagen) {

            imagen = document.createElement("img");

            imagen.className = "card__poster";

            // Colocamos la imagen antes de los datos
            tarjeta.insertBefore(imagen, cuerpo);

        }


        // Obtenemos la ruta de la imagen
        const ruta = "../../" + pelicula.imagen;


        // Actualizamos la imagen si la ruta es diferente
        if (imagen.getAttribute("src") !== ruta) {

            imagen.src = ruta;

        }


        // Añadimos el texto alternativo de la imagen
        imagen.alt = "Cartel de " + pelicula.titulo;


        // Aplicamos las clases segun la disponibilidad
        tarjeta.classList.toggle(
            "disponible",
            pelicula.disponible
        );

        tarjeta.classList.toggle(
            "agotada",
            !pelicula.disponible
        );


        // Buscamos el mensaje de disponibilidad
        // En el ejercicio 5.4 es el ultimo parrafo
        // En el ejercicio 5.8 tambien tenemos la sinopsis

        const estado = cuerpo.querySelector(".badge") ||
            cuerpo.lastElementChild;


        // Comprobamos que no estamos modificando la sinopsis
        if (estado && !estado.classList.contains("sinopsis")) {

            // Asignamos la clase correspondiente
            estado.className = pelicula.disponible
                ? "badge"
                : "badge badge--off";


            // Actualizamos el texto de disponibilidad
            estado.textContent = pelicula.disponible
                ? "Disponible"
                : "No disponible";

        }

    }

}


// Añadimos los carteles iniciales
ponerCarteles55();


// Observamos los cambios del catalogo
const observador55 = new MutationObserver(ponerCarteles55);


// Cuando se añaden o eliminan tarjetas
// comprobamos nuevamente los carteles

observador55.observe(catalogo55, {

    childList: true

});
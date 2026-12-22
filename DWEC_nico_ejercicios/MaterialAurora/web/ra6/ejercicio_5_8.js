//refix
"use strict";

function prepararCapas58() {

    // Seleccionamos las tarjetas actuales del catálogo
    const tarjetas = catalogo57.querySelectorAll(".card");

    // Recorremos las tarjetas
    for (const tarjeta of tarjetas) {

        // Evitamos repetir eventos al aplicar filtros
        if (tarjeta.classList.contains("tarjeta-interactiva")) {

            continue;

        }

        // Obtenemos el título y el cuerpo de la tarjeta
        const titulo = tarjeta.querySelector("h3");
        const cuerpo = tarjeta.querySelector(".card__body");


        // Comprobamos que existan los elementos
        if (!titulo || !cuerpo) {

            continue;

        }

        // Buscamos la película correspondiente en el array
        // El orden puede cambiar al aplicar filtros

        const indice = peliculasAurora.findIndex(function (pelicula) {

            return pelicula.titulo === titulo.textContent.trim();

        });


        // Si no encontramos la película continuamos
        if (indice === -1) {

            continue;

        }


        // Obtenemos los datos de la película
        const pelicula = peliculasAurora[indice];


        // Comprobamos si la tarjeta ya tiene sinopsis
        let sinopsis = cuerpo.querySelector(".sinopsis");


        // Creamos la sinopsis si todavía no existe
        if (!sinopsis) {

            sinopsis = document.createElement("p");

            sinopsis.className = "sinopsis";

            cuerpo.appendChild(sinopsis);

        }


        // Añadimos el texto de la sinopsis
        sinopsis.textContent = pelicula.sinopsis;

        // Aplicamos los estilos CSS de la tarjeta
        tarjeta.classList.add("tarjeta-interactiva");

        // Permitimos seleccionar la tarjeta con el teclado
        tarjeta.tabIndex = 0;

        // Asignamos un identificador al contenido
        cuerpo.id = "datos58-" + indice;


        // Indicamos que la tarjeta funciona como un botón
        tarjeta.setAttribute("role", "button");
        tarjeta.setAttribute("aria-controls", cuerpo.id);
        tarjeta.setAttribute("aria-expanded", "false");
        tarjeta.setAttribute(
            "aria-label",
            "Mostrar datos de " + pelicula.titulo
        );


        // Función para mostrar u ocultar los datos
        function alternarDatos() {

            // Añadimos o eliminamos la clase mostrar-datos
            const visible = tarjeta.classList.toggle("mostrar-datos");


            // Actualizamos el estado de la tarjeta
            tarjeta.setAttribute(
                "aria-expanded",
                String(visible)
            );


            if (visible) {

                tarjeta.setAttribute(
                    "aria-label",
                    "Ocultar datos de " + pelicula.titulo
                );

                tarjeta.setAttribute(
                    "aria-describedby",
                    cuerpo.id
                );

            } else {

                tarjeta.setAttribute(
                    "aria-label",
                    "Mostrar datos de " + pelicula.titulo
                );

                tarjeta.removeAttribute("aria-describedby");

            }

        }


        // Mostramos u ocultamos los datos al hacer clic
        tarjeta.onclick = alternarDatos;

        // Permitimos utilizar Intro y la barra espaciadora
        tarjeta.onkeydown = function (evento) {

            if (evento.key === "Enter" || evento.key === " ") {

                // Evitamos el desplazamiento de la página
                evento.preventDefault();


                // Evitamos repetir la acción al mantener pulsada la tecla
                if (!evento.repeat) {

                    alternarDatos();

                }

            }

        };

    }

}


// Preparamos las tarjetas iniciales
prepararCapas58();

// Observamos los cambios del catálogo
const observador58 = new MutationObserver(prepararCapas58);

// Volvemos a preparar las tarjetas cuando se carga el .json
// o cuando cambian los filtros

observador58.observe(catalogo57, {

    childList: true

});

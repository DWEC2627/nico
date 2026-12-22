//refix
"use strict";

// Conservamos las diez peliculas del array de RA4

const peliculasAurora = [

    {
        titulo: "Interstellar",
        director: "Christopher Nolan",
        anio: 2014,
        genero: "Ciencia ficción",
        precio: 3.99,
        disponible: true,
        valoracion: 4.8,
        sinopsis: "Un grupo de exploradores viaja más allá de nuestra galaxia en busca de un nuevo hogar para la humanidad.",
        imagen: "img/interstellar.jpg"
    },

    {
        titulo: "Mad Max: Fury Road",
        director: "George Miller",
        anio: 2015,
        genero: "Acción",
        precio: 3.49,
        disponible: false,
        valoracion: 4.7,
        sinopsis: "Max se une a Furiosa en una huida desesperada a través de un desierto devastado.",
        imagen: "img/mad-max-fury-road.jpg"
    },

    {
        titulo: "The Grand Budapest Hotel",
        director: "Wes Anderson",
        anio: 2014,
        genero: "Comedia",
        precio: 2.49,
        disponible: true,
        valoracion: 4.6,
        sinopsis: "Las aventuras de un conserje y su joven ayudante en un famoso hotel europeo.",
        imagen: "img/the-grand-budapest-hotel.jpg"
    },

    {
        titulo: "Whiplash",
        director: "Damien Chazelle",
        anio: 2014,
        genero: "Drama",
        precio: 2.99,
        disponible: true,
        valoracion: 4.8,
        sinopsis: "Un joven batería busca alcanzar la excelencia bajo la exigente dirección de un profesor.",
        imagen: "img/whiplash.jpg"
    },

    {
        titulo: "Spirited Away",
        director: "Hayao Miyazaki",
        anio: 2001,
        genero: "Animación",
        precio: 2.49,
        disponible: true,
        valoracion: 4.9,
        sinopsis: "Una niña llega a un mundo fantástico poblado por espíritus y criaturas extraordinarias.",
        imagen: "img/spirited-away.jpg"
    },

    {
        titulo: "Arrival",
        director: "Denis Villeneuve",
        anio: 2016,
        genero: "Ciencia ficción",
        precio: 2.99,
        disponible: true,
        valoracion: 4.6,
        sinopsis: "Una lingüista intenta comunicarse con unas misteriosas criaturas llegadas del espacio.",
        imagen: "img/arrival.jpg"
    },

    {
        titulo: "Parasite",
        director: "Bong Joon-ho",
        anio: 2019,
        genero: "Drama",
        precio: 3.49,
        disponible: true,
        valoracion: 4.9,
        sinopsis: "Una familia consigue introducirse progresivamente en la vida de otra familia de una clase social privilegiada.",
        imagen: "img/parasite.jpg"
    },

    {
        titulo: "The Matrix",
        director: "The Wachowskis",
        anio: 1999,
        genero: "Ciencia ficción",
        precio: 2.99,
        disponible: true,
        valoracion: 4.7,
        sinopsis: "Un programador descubre que la realidad que conoce oculta una verdad mucho más compleja.",
        imagen: "img/the-matrix.jpg"
    },

    {
        titulo: "Her",
        director: "Spike Jonze",
        anio: 2013,
        genero: "Romance",
        precio: 2.49,
        disponible: true,
        valoracion: 4.4,
        sinopsis: "Un hombre desarrolla una relación inesperada con un avanzado sistema operativo.",
        imagen: "img/her.jpg"
    },

    {
        titulo: "Get Out",
        director: "Jordan Peele",
        anio: 2017,
        genero: "Terror",
        precio: 3.49,
        disponible: true,
        valoracion: 4.5,
        sinopsis: "Una visita aparentemente normal a la familia de su pareja se transforma en una experiencia inquietante.",
        imagen: "img/get-out.jpg"
    }

];


// Seleccionamos el contenedor del catalogo
const catalogo54 = document.getElementById("catalogo");


// Utilizamos la tarjeta del ejercicio 5.3 como modelo
// Si no existe creamos un nuevo elemento article

const modelo54 = catalogo54.querySelector(".card") ||
    document.createElement("article");

modelo54.className = "card";


// Funcion para crear la tarjeta de una pelicula
function crearTarjeta54(pelicula) {

    // Copiamos la estructura de la tarjeta del ejercicio 5.3
    // sin copiar los parrafos que contiene
    const tarjeta = modelo54.cloneNode(false);


    // Creamos el contenedor de los datos
    const cuerpo = document.createElement("div");

    cuerpo.className = "card__body";


    // Creamos el titulo de la pelicula
    const titulo = document.createElement("h3");

    titulo.textContent = pelicula.titulo;

    cuerpo.appendChild(titulo);


    // Guardamos los datos de la pelicula en un array
    const datos = [

        "Director: " + pelicula.director,

        "Año: " + pelicula.anio,

        "Género: " + pelicula.genero,

        "Precio: " +
            pelicula.precio.toFixed(2).replace(".", ",") + " €",

        "Valoración: " +
            pelicula.valoracion.toFixed(1).replace(".", ",") + " ★",

        pelicula.disponible
            ? "Disponible"
            : "No disponible"

    ];


    // Recorremos los datos de la pelicula
    for (const dato of datos) {

        // Creamos un parrafo para cada dato
        const parrafo = document.createElement("p");

        parrafo.textContent = dato;

        // Añadimos el parrafo al cuerpo de la tarjeta
        cuerpo.appendChild(parrafo);

    }


    // Añadimos el cuerpo a la tarjeta
    tarjeta.appendChild(cuerpo);


    // Devolvemos la tarjeta creada
    return tarjeta;

}


// Funcion para generar todas las tarjetas del catalogo
function dibujarTarjetas54() {

    // Creamos una tarjeta por cada pelicula del array
    const tarjetas = peliculasAurora.map(crearTarjeta54);


    // Sustituimos las tarjetas anteriores por las nuevas
    // para evitar duplicados

    catalogo54.replaceChildren(...tarjetas);

}


// Generamos el catalogo inicial
dibujarTarjetas54();
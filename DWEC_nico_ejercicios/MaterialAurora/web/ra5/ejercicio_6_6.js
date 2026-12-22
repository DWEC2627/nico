//refix
"use strict";

// Funcion principal del ejercicio
function iniciarRegistro66() {

    // Seleccionamos el formulario premium
    const formulario = document.getElementById("form");

    // Comprobamos que exista el formulario
    // En el HTML anterior de RA6 solamente tenemos el 6.5
    if (!formulario) {
        return;
    }


    // Funcion para seleccionar elementos por su identificador
    const id = nombre => document.getElementById(nombre);

    // Seleccionamos todos los campos del formulario
    const campos = formulario.querySelectorAll("input");

    // Seleccionamos el resumen de errores
    const resumen = id("summary");

    // Controlamos si ya se ha revisado el formulario completo
    let revisado = false;


    // Añadimos las restricciones a los campos
    for (const campo of campos) {

        campo.required = true;

        id(campo.id + "-error").setAttribute(
            "aria-live",
            "polite"
        );

    }


    // Restricciones del nombre
    id("name").minLength = 3;
    id("name").maxLength = 60;
    id("name").pattern = "[\\p{L} '’\\-]+";


    // Restricciones del correo electronico
    id("email").type = "email";
    id("email").pattern = "[^\\s@]+@[^\\s@]+\\.[^\\s@]+";


    // Restricciones de la contraseña
    id("password").minLength = 8;


    // Restricciones del telefono
    id("phone").pattern =
        "(?:(?:\\+34|0034) *)?[6789](?: *[0-9]){8}";


    // Restricciones del DNI o NIE
    id("dni").pattern =
        "(?:[0-9]{8}|[XYZxyz][0-9]{7})[a-zA-Z]";


    // Restricciones de la fecha de caducidad
    id("expiry").pattern = "(0[1-9]|1[0-2])/[0-9]{2}";


    // Restricciones del codigo de seguridad
    id("cvc").pattern = "[0-9]{3,4}";


    // Funcion para calcular la edad
    function calcularEdad(fecha) {

        const [anio, mes, dia] = fecha.split("-").map(Number);

        const hoy = new Date();

        const mesActual = hoy.getMonth() + 1;

        let edad = hoy.getFullYear() - anio;

        // Si todavia no ha cumplido años restamos uno
        if (
            mes > mesActual ||
            (mes === mesActual && dia > hoy.getDate())
        ) {
            edad--;
        }

        return edad;

    }


    // Funcion para comprobar la letra del DNI o NIE
    function letraCorrecta(valor) {

        const letras = "TRWAGMYFPDXBNJZSQVHLCKE";

        const documento = valor.toUpperCase();

        // Sustituimos las letras iniciales del NIE
        const numero = documento.slice(0, -1)
            .replace("X", "0")
            .replace("Y", "1")
            .replace("Z", "2");

        // Calculamos la letra correspondiente
        return letras[Number(numero) % 23] === documento.slice(-1);

    }


    // Funcion para identificar el tipo de tarjeta
    function marcaTarjeta(numero) {

        const inicio = Number(numero.slice(0, 4));

        // Comprobamos si es Visa
        if (/^4[0-9]{12}([0-9]{3}){0,2}$/.test(numero)) {
            return "Visa";
        }

        // Comprobamos si es American Express
        if (/^3[47][0-9]{13}$/.test(numero)) {
            return "Amex";
        }

        // Comprobamos si es Mastercard
        if (
            /^[0-9]{16}$/.test(numero) &&
            (/^5[1-5]/.test(numero) ||
            (inicio >= 2221 && inicio <= 2720))
        ) {
            return "Mastercard";
        }

        return "";

    }


    // Funcion para comprobar el algoritmo de Luhn
    function pasaLuhn(numero) {

        let suma = 0;
        let duplicar = false;

        // Recorremos el numero desde la derecha
        for (let i = numero.length - 1; i >= 0; i--) {

            let cifra = Number(numero[i]);

            // Duplicamos las cifras alternas
            if (duplicar) {

                cifra *= 2;

                if (cifra > 9) {
                    cifra -= 9;
                }

            }

            suma += cifra;

            duplicar = !duplicar;

        }

        // Comprobamos que la suma sea multiplo de 10
        return suma % 10 === 0;

    }


    // Funcion para comprobar la fecha de caducidad
    function caducidadValida(valor) {

        const [mes, anio] = valor.split("/").map(Number);

        const hoy = new Date();

        const anios =
            (anio - hoy.getFullYear() % 100 + 100) % 100;

        const meses =
            anios * 12 + mes - (hoy.getMonth() + 1);

        // Permitimos desde el mes actual hasta 20 años
        return meses >= 0 && meses <= 240;

    }


    // Funcion para obtener el error de cada campo
    function obtenerError(campo) {

        const valor = campo.value;

        const validez = campo.validity;

        // Eliminamos espacios y guiones de la tarjeta
        const numero = id("card").value.replace(/[ -]/g, "");

        const marca = marcaTarjeta(numero);


        // Comprobamos las condiciones
        if (campo.id === "terms") {

            return campo.checked
                ? ""
                : "Debes aceptar las condiciones.";

        }


        // Comprobamos los campos obligatorios
        if (validez.valueMissing || valor.trim() === "") {

            return "Este campo es obligatorio.";

        }


        // Comprobamos cada campo del formulario
        switch (campo.id) {

            // Validacion del nombre
            case "name":

                if (
                    valor.trim().length < 3 ||
                    valor.length > 60 ||
                    validez.patternMismatch ||
                    !/\p{L}/u.test(valor)
                ) {

                    return "Usa de 3 a 60 caracteres con letras, espacios, guiones o apóstrofos.";

                }

                break;


            // Validacion del correo
            case "email":

                if (
                    validez.typeMismatch ||
                    validez.patternMismatch
                ) {

                    return "Correo no válido.";

                }

                break;


            // Validacion de la contraseña
            case "password":

                if (
                    valor.length < 8 ||
                    !/\p{Lu}/u.test(valor) ||
                    !/\p{Ll}/u.test(valor) ||
                    !/\d/.test(valor)
                ) {

                    return "Usa al menos 8 caracteres con mayúscula, minúscula y número.";

                }

                break;


            // Confirmacion de la contraseña
            case "confirm":

                if (valor !== id("password").value) {

                    return "Las contraseñas no coinciden.";

                }

                break;


            // Validacion de la fecha de nacimiento
            case "birthdate": {

                const edad = calcularEdad(valor);

                if (edad < 18 || edad > 120) {

                    return "Debes tener entre 18 y 120 años.";

                }

                break;

            }


            // Validacion del telefono
            case "phone":

                if (validez.patternMismatch) {

                    return "Usa 9 cifras con prefijo opcional +34 o 0034.";

                }

                break;


            // Validacion del DNI o NIE
            case "dni":

                if (validez.patternMismatch) {

                    return "Revisa el formato del DNI o NIE.";

                }

                if (!letraCorrecta(valor)) {

                    return "La letra de control es incorrecta.";

                }

                break;


            // Validacion de la tarjeta
            case "card":

                if (!marca) {

                    return "Revisa el número y la longitud de la tarjeta.";

                }

                if (!pasaLuhn(numero)) {

                    return "La tarjeta no supera la comprobación de Luhn.";

                }

                break;


            // Validacion de la caducidad
            case "expiry":

                if (validez.patternMismatch) {

                    return "Usa el formato MM/AA.";

                }

                if (!caducidadValida(valor)) {

                    return "Elige desde este mes hasta dentro de 20 años.";

                }

                break;


            // Validacion del codigo de seguridad
            case "cvc": {

                if (!marca) {

                    return "Revisa primero el número de tarjeta.";

                }

                const cifras = marca === "Amex" ? 4 : 3;

                if (
                    validez.patternMismatch ||
                    valor.length !== cifras
                ) {

                    return "El CVC de " + marca +
                        " debe tener " + cifras + " cifras.";

                }

                break;

            }

        }

        // Si no existen errores devolvemos una cadena vacia
        return "";

    }


    // Funcion para validar un campo individual
    function validar(campo) {

        // Limpiamos los errores anteriores
        campo.setCustomValidity("");

        // Establecemos el mensaje personalizado
        campo.setCustomValidity(obtenerError(campo));

        // Comprobamos si el campo es valido
        const correcto = campo.checkValidity();

        // Indicamos si el campo contiene errores
        campo.setAttribute("aria-invalid", String(!correcto));

        // Mostramos el mensaje debajo del campo
        id(campo.id + "-error").textContent =
            campo.validationMessage;

        return correcto;

    }


    // Funcion para revisar todo el formulario
    function revisarTodo() {

        revisado = true;

        // Limpiamos el resumen anterior
        resumen.replaceChildren();

        // Creamos una lista para los errores
        const lista = document.createElement("ul");


        // Recorremos todos los campos
        for (const campo of campos) {

            if (!validar(campo)) {

                const punto = document.createElement("li");

                const enlace = document.createElement("a");

                // Creamos un enlace al campo incorrecto
                enlace.href = "#" + campo.id;

                enlace.textContent =
                    campo.labels[0].textContent.trim() +
                    " — " + campo.validationMessage;

                punto.appendChild(enlace);

                lista.appendChild(punto);

            }

        }


        // Ocultamos el resumen si no existen errores
        resumen.hidden = lista.childElementCount === 0;


        // Mostramos el resumen de errores
        if (!resumen.hidden) {

            const titulo = document.createElement("h3");

            titulo.textContent = "Revisa los siguientes campos";

            resumen.append(titulo, lista);

        }

        return resumen.hidden;

    }


    // Validacion mientras el usuario escribe
    formulario.addEventListener("input", function (evento) {

        // Si ya se ha enviado el formulario revisamos todo
        if (revisado) {

            revisarTodo();

            return;

        }

        // Obtenemos el campo modificado
        const campo = evento.target;

        validar(campo);


        // Comprobamos nuevamente la confirmacion de contraseña
        if (
            campo.id === "password" &&
            id("confirm").value
        ) {

            validar(id("confirm"));

        }


        // Comprobamos nuevamente el CVC si cambia la tarjeta
        if (
            campo.id === "card" &&
            id("cvc").value
        ) {

            validar(id("cvc"));

        }

    });


    // Evento para enviar el formulario
    formulario.addEventListener("submit", function (evento) {

        // Evitamos que se recargue la pagina
        evento.preventDefault();

        // Comprobamos todos los campos
        if (revisarTodo()) {

            // Mostramos la ventana de confirmacion
            id("success").showModal();

        } else {

            // Situamos el foco en el resumen de errores
            resumen.focus();

        }

    });


    // Funcion para rellenar el formulario con datos de prueba
    function rellenar(correcto) {

        const anio =
            String(new Date().getFullYear() + 2).slice(-2);

        id("name").value =
            correcto ? "Ana Pérez" : "A1";

        id("email").value =
            correcto ? "ana@example.com" : "ana@";

        id("password").value =
            correcto ? "Prueba123" : "abc";

        id("confirm").value =
            correcto ? "Prueba123" : "xyz";

        id("birthdate").value =
            correcto ? "1995-06-15" : "2020-06-15";

        id("phone").value =
            correcto ? "+34 612 345 678" : "123";

        id("dni").value =
            correcto ? "12345678Z" : "12345678A";

        id("card").value =
            correcto
                ? "4242 4242 4242 4242"
                : "4242 4242 4242 4241";

        id("expiry").value =
            correcto ? "12/" + anio : "13/20";

        id("cvc").value =
            correcto ? "123" : "1234";

        id("terms").checked = correcto;

        // Revisamos los datos introducidos
        revisarTodo();

    }


    // Boton para introducir datos validos
    id("fill-valid").addEventListener("click", function () {

        rellenar(true);

    });


    // Boton para introducir datos incorrectos
    id("fill-invalid").addEventListener("click", function () {

        rellenar(false);

    });


    // Boton para mostrar u ocultar la contraseña
    id("toggle-password").addEventListener("click", function () {

        const mostrar = id("password").type === "password";

        id("password").type =
            mostrar ? "text" : "password";

        this.setAttribute(
            "aria-label",
            mostrar ? "Ocultar contraseña" : "Mostrar contraseña"
        );

    });


    // Boton para cerrar la ventana de confirmacion
    id("close-dialog").addEventListener("click", function () {

        id("success").close();

    });


    // Reiniciamos el formulario al cerrar la ventana
    id("success").addEventListener("close", function () {

        // Limpiamos los datos introducidos
        formulario.reset();

        revisado = false;

        // Ocultamos el resumen de errores
        resumen.hidden = true;

        resumen.replaceChildren();

        // Restauramos la visibilidad de la contraseña
        id("password").type = "password";

        id("toggle-password").setAttribute(
            "aria-label",
            "Mostrar contraseña"
        );


        // Eliminamos todos los mensajes de error
        for (const campo of campos) {

            campo.setCustomValidity("");

            campo.removeAttribute("aria-invalid");

            id(campo.id + "-error").textContent = "";

        }

        // Colocamos el cursor en el primer campo
        id("name").focus();

    });

}


// Iniciamos el ejercicio 6.6
iniciarRegistro66();
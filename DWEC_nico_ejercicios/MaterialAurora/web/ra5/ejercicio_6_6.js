"use strict";

const id = nombre => document.getElementById(nombre);
const formulario = id("form");
const campos = formulario.querySelectorAll("input");
const resumen = id("summary");
let revisado = false;

// Añadimos las restricciones sin modificar la plantilla.
for (const campo of campos) {
    campo.required = true;
    id(campo.id + "-error").setAttribute("aria-live", "polite");
}

id("name").minLength = 3;
id("name").maxLength = 60;
id("name").pattern = "[\\p{L} '’\\-]+";
id("email").type = "email";
id("email").pattern = "[^\\s@]+@[^\\s@]+\\.[^\\s@]+";
id("password").minLength = 8;
id("phone").pattern = "(?:(?:\\+34|0034) *)?[6789](?: *[0-9]){8}";
id("dni").pattern = "(?:[0-9]{8}|[XYZxyz][0-9]{7})[a-zA-Z]";
id("expiry").pattern = "(0[1-9]|1[0-2])/[0-9]{2}";
id("cvc").pattern = "[0-9]{3,4}";

function calcularEdad(fecha) {
    const [anio, mes, dia] = fecha.split("-").map(Number);
    const hoy = new Date();
    const mesActual = hoy.getMonth() + 1;
    let edad = hoy.getFullYear() - anio;

    // Si aún no ha cumplido años, restamos uno.
    if (mes > mesActual || (mes === mesActual && dia > hoy.getDate())) {
        edad--;
    }
    return edad;
}

function letraCorrecta(valor) {
    const letras = "TRWAGMYFPDXBNJZSQVHLCKE";
    const documento = valor.toUpperCase();
    const numero = documento.slice(0, -1)
        .replace("X", "0").replace("Y", "1").replace("Z", "2");
    return letras[Number(numero) % 23] === documento.slice(-1);
}

function marcaTarjeta(numero) {
    const inicio = Number(numero.slice(0, 4));
    if (/^4[0-9]{12}([0-9]{3}){0,2}$/.test(numero)) return "Visa";
    if (/^3[47][0-9]{13}$/.test(numero)) return "Amex";
    if (/^[0-9]{16}$/.test(numero) &&
        (/^5[1-5]/.test(numero) || (inicio >= 2221 && inicio <= 2720))) {
        return "Mastercard";
    }
    return "";
}

function pasaLuhn(numero) {
    let suma = 0;
    let duplicar = false;

    // Recorremos el número desde la derecha y duplicamos cifras alternas.
    for (let i = numero.length - 1; i >= 0; i--) {
        let cifra = Number(numero[i]);
        if (duplicar) {
            cifra *= 2;
            if (cifra > 9) cifra -= 9;
        }
        suma += cifra;
        duplicar = !duplicar;
    }
    return suma % 10 === 0;
}

function caducidadValida(valor) {
    const [mes, anio] = valor.split("/").map(Number);
    const hoy = new Date();
    const anios = (anio - hoy.getFullYear() % 100 + 100) % 100;
    const meses = anios * 12 + mes - (hoy.getMonth() + 1);
    return meses >= 0 && meses <= 240;
}

function obtenerError(campo) {
    const valor = campo.value;
    const validez = campo.validity;
    const numero = id("card").value.replace(/[ -]/g, "");
    const marca = marcaTarjeta(numero);

    if (campo.id === "terms") {
        return campo.checked ? "" : "Debes aceptar las condiciones.";
    }
    if (validez.valueMissing || valor.trim() === "") {
        return "Este campo es obligatorio.";
    }

    switch (campo.id) {
        case "name":
            if (valor.trim().length < 3 || valor.length > 60 ||
                validez.patternMismatch || !/\p{L}/u.test(valor)) {
                return "Usa de 3 a 60 caracteres con letras, espacios, guiones o apóstrofos.";
            }
            break;
        case "email":
            if (validez.typeMismatch || validez.patternMismatch) return "Correo no válido.";
            break;
        case "password":
            if (valor.length < 8 || !/\p{Lu}/u.test(valor) ||
                !/\p{Ll}/u.test(valor) || !/\d/.test(valor)) {
                return "Usa al menos 8 caracteres con mayúscula, minúscula y número.";
            }
            break;
        case "confirm":
            if (valor !== id("password").value) return "Las contraseñas no coinciden.";
            break;
        case "birthdate": {
            const edad = calcularEdad(valor);
            if (edad < 18 || edad > 120) return "Debes tener entre 18 y 120 años.";
            break;
        }
        case "phone":
            if (validez.patternMismatch) return "Usa 9 cifras con prefijo opcional +34 o 0034.";
            break;
        case "dni":
            if (validez.patternMismatch) return "Revisa el formato del DNI o NIE.";
            if (!letraCorrecta(valor)) return "La letra de control es incorrecta.";
            break;
        case "card":
            if (!marca) return "Revisa el número y la longitud de la tarjeta.";
            if (!pasaLuhn(numero)) return "La tarjeta no supera la comprobación de Luhn.";
            break;
        case "expiry":
            if (validez.patternMismatch) return "Usa el formato MM/AA.";
            if (!caducidadValida(valor)) return "Elige desde este mes hasta dentro de 20 años.";
            break;
        case "cvc": {
            if (!marca) return "Revisa primero el número de tarjeta.";
            const cifras = marca === "Amex" ? 4 : 3;
            if (validez.patternMismatch || valor.length !== cifras) {
                return "El CVC de " + marca + " debe tener " + cifras + " cifras.";
            }
            break;
        }
    }
    return "";
}

function validar(campo) {
    campo.setCustomValidity("");
    campo.setCustomValidity(obtenerError(campo));
    const correcto = campo.checkValidity();
    campo.setAttribute("aria-invalid", String(!correcto));
    id(campo.id + "-error").textContent = campo.validationMessage;
    return correcto;
}

function revisarTodo() {
    revisado = true;
    resumen.replaceChildren();
    const lista = document.createElement("ul");

    for (const campo of campos) {
        if (!validar(campo)) {
            const punto = document.createElement("li");
            const enlace = document.createElement("a");
            enlace.href = "#" + campo.id;
            enlace.textContent = campo.labels[0].textContent.trim() + " — " + campo.validationMessage;
            punto.appendChild(enlace);
            lista.appendChild(punto);
        }
    }

    resumen.hidden = lista.childElementCount === 0;
    if (!resumen.hidden) {
        const titulo = document.createElement("h3");
        titulo.textContent = "Revisa los siguientes campos";
        resumen.append(titulo, lista);
    }
    return resumen.hidden;
}

formulario.addEventListener("input", function (evento) {
    if (revisado) {
        revisarTodo();
        return;
    }
    const campo = evento.target;
    validar(campo);

    // Si cambia un dato, revisamos también el campo que depende de él.
    if (campo.id === "password" && id("confirm").value) validar(id("confirm"));
    if (campo.id === "card" && id("cvc").value) validar(id("cvc"));
});

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    if (revisarTodo()) {
        id("success").showModal();
    } else {
        resumen.focus();
    }
});

// Los dos botones de la plantilla usan datos de prueba.
function rellenar(correcto) {
    const anio = String(new Date().getFullYear() + 2).slice(-2);
    id("name").value = correcto ? "Ana Pérez" : "A1";
    id("email").value = correcto ? "ana@example.com" : "ana@";
    id("password").value = correcto ? "Prueba123" : "abc";
    id("confirm").value = correcto ? "Prueba123" : "xyz";
    id("birthdate").value = correcto ? "1995-06-15" : "2020-06-15";
    id("phone").value = correcto ? "+34 612 345 678" : "123";
    id("dni").value = correcto ? "12345678Z" : "12345678A";
    id("card").value = correcto ? "4242 4242 4242 4242" : "4242 4242 4242 4241";
    id("expiry").value = correcto ? "12/" + anio : "13/20";
    id("cvc").value = correcto ? "123" : "1234";
    id("terms").checked = correcto;
    revisarTodo();
}

id("fill-valid").addEventListener("click", () => rellenar(true));
id("fill-invalid").addEventListener("click", () => rellenar(false));

id("toggle-password").addEventListener("click", function () {
    const mostrar = id("password").type === "password";
    id("password").type = mostrar ? "text" : "password";
    this.setAttribute("aria-label", mostrar ? "Ocultar contraseña" : "Mostrar contraseña");
});

id("close-dialog").addEventListener("click", () => id("success").close());

id("success").addEventListener("close", function () {
    formulario.reset();
    revisado = false;
    resumen.hidden = true;
    resumen.replaceChildren();
    id("password").type = "password";
    id("toggle-password").setAttribute("aria-label", "Mostrar contraseña");
    for (const campo of campos) {
        campo.setCustomValidity("");
        campo.removeAttribute("aria-invalid");
        id(campo.id + "-error").textContent = "";
    }
    id("name").focus();
});

/* Vehículo y Tarifa */
let tipoVehiculo = "COCHE";
let precioHoraTxt = "2.50";     // String
let alturaMaximaTxt = "2.10";  // String

/* Usuario y Reserva */
let nombreUsuario = "Carlos";
let horasEstanciaTxt = "5";    // String
let alturaVehiculo = 1.95;     // Number
let saldoTarjeta = 10.00;      // Number
let tipoPase = "CUBIERTO";     // ESTÁNDAR o CUBIERTO

// Edades de ejemplo (no indicadas en el enunciado)
let edadConductor = 25;
let edadMinima = 18;

// Recorremos los dos casos con un bucle for
for (let caso = 1; caso <= 2; caso++) {

    // En el segundo caso cambiamos los datos a Elena
    if (caso === 2) {
        nombreUsuario = "Elena";
        tipoVehiculo = "MOTO";
        precioHoraTxt = "1.50";
        horasEstanciaTxt = "6";
        alturaVehiculo = 1.10;
        saldoTarjeta = 8.50;
        tipoPase = "ESTÁNDAR";
        edadConductor = 22;
    }

    // Convertimos los textos a numeros
    let precioHora = Number(precioHoraTxt);
    let alturaMaxima = Number(alturaMaximaTxt);
    let horasEstancia = Number(horasEstanciaTxt);

    console.log("-----------------------------");
    console.log("PARKING METROPARK");
    console.log("Usuario: " + nombreUsuario);
    console.log("Vehiculo: " + tipoVehiculo);
    console.log("Horas: " + horasEstancia);
    console.log("Pase: " + tipoPase);

    // Calculamos el recargo segun el tipo de pase
    let recargoHora = 0;

    switch (tipoPase) {

        case "ESTÁNDAR":
            recargoHora = 0;
            break;

        case "CUBIERTO":
            recargoHora = 0.40;
            break;

        default:
            console.log("DENEGADO: Pase no valido");
            continue;
    }

    // Calculamos el precio de cada hora
    let costeTotal = 0;
    let hora = 1;

    while (hora <= horasEstancia) {

        let precioAplicado = precioHora;

        // Horas 3 y 4: descuento del 15%
        if (hora === 3 || hora === 4) {
            precioAplicado = precioHora * 0.85;
        }

        // Desde la hora 5: descuento del 40%
        else if (hora >= 5) {
            precioAplicado = precioHora * 0.60;
        }

        // Sumamos el recargo del pase
        let costeHora = precioAplicado + recargoHora;

        // Acumulamos el coste
        costeTotal = costeTotal + costeHora;

        console.log(
            "Hora " + hora + ": " +
            costeHora.toFixed(3) + " euros"
        );

        hora++;
    }

    // Redondeamos solo el total final a centimos
    costeTotal = Math.round(
        (costeTotal + Number.EPSILON) * 100
    ) / 100;

    console.log(
        "Coste total: " + costeTotal.toFixed(2) + " euros"
    );

    // VALIDACIONES DE ACCESO

    // Primera validacion: altura del coche
    if (
        tipoVehiculo === "COCHE" &&
        alturaVehiculo > alturaMaxima
    ) {
        console.log("DENEGADO: Galibo");

    // Segunda validacion: edad del conductor
    } else if (edadConductor < edadMinima) {
        console.log("DENEGADO: Edad");

    // Tercera validacion: saldo insuficiente
    } else if (saldoTarjeta < costeTotal) {
        console.log("DENEGADO: Saldo insuficiente");

    // Si cumple todas las condiciones
    } else {

        let saldoRestante = saldoTarjeta - costeTotal;

        console.log("ACCESO AUTORIZADO");
        console.log(
            "Total a pagar: " +
            costeTotal.toFixed(2) + " euros"
        );

        console.log(
            "Saldo restante: " +
            saldoRestante.toFixed(2) + " euros"
        );
    }
}


function contrasenasSegmentadas(partes, reglas) {

    const resultado = [];
    const usados = Array(partes.length).fill(false);

    function construir(actual) {

        if (actual.length === partes.length) {

            for (const regla of reglas) {

                const primero = actual.indexOf(regla[0]);
                const segundo = actual.indexOf(regla[1]);

                if (segundo !== primero + 1) {
                    return;
                }
            }

            resultado.push(actual.join(""));
            return;
        }

        for (let i = 0; i < partes.length; i++) {

            if (!usados[i]) {

                usados[i] = true;
                actual.push(partes[i]);

                construir(actual);

                actual.pop();
                usados[i] = false;
            }
        }
    }

    construir([]);

    return [...new Set(resultado)].sort();
}

// Prueba
console.log(contrasenasSegmentadas(
    ["AB", "CD", "EF"],
    [["AB", "CD"]]
));
// ["ABCDEF", "EFABCD"]


function contarDesfiles(notas) {

    let resultado = 0;

    for (let i = 0; i < notas.length; i++) {

        const usados = [];
        let minimo = Infinity;
        let maximo = -Infinity;

        for (let j = i; j < notas.length; j++) {

            if (usados.includes(notas[j])) {
                break;
            }

            usados.push(notas[j]);

            if (notas[j] < minimo) {
                minimo = notas[j];
            }

            if (notas[j] > maximo) {
                maximo = notas[j];
            }

            if (j > i && maximo - minimo === j - i) {
                resultado++;
            }
        }
    }

    return resultado;
}

// Pruebas
console.log(contarDesfiles([1, 2, 3])); // 3
console.log(contarDesfiles([1, 3, 2])); // 2
console.log(contarDesfiles([1, 1, 2])); // 1

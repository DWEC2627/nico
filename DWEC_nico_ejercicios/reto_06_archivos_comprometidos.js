
function getCompromisedFiles(lastSafeDownload, droneLogs) {

    const archivos = [];

    for (const registro of droneLogs) {

        const id = registro[0];
        const fecha = registro[1];

        if (fecha > lastSafeDownload && !archivos.includes(id)) {
            archivos.push(id);
        }
    }

    archivos.sort((a, b) => a - b);

    return archivos;
}

// Pruebas
console.log(getCompromisedFiles(100, [
    [5, 90],
    [3, 101],
    [2, 120],
    [3, 130],
    [10, 101]
]));
// [2, 3, 10]

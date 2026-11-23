
function resolverConflictos(firstUserChanges, secondUserChanges) {

    const texto = [];
    const cambios = firstUserChanges.concat(secondUserChanges);

    for (const cambio of cambios) {

        if (cambio.op === "insert") {

            if (cambio.index >= 0 && cambio.index <= texto.length) {
                texto.splice(cambio.index, 0, cambio.text);
            }

        } else if (cambio.op === "delete") {

            if (cambio.index >= 0 && cambio.index < texto.length) {
                texto.splice(cambio.index, 1);
            }
        }
    }

    return texto;
}

// Prueba
const usuario1 = [
    { user: "A", op: "insert", index: 0, text: "Hola" },
    { user: "A", op: "insert", index: 1, text: "mundo" }
];

const usuario2 = [
    { user: "B", op: "delete", index: 0, text: "" },
    { user: "B", op: "insert", index: 0, text: "Buen" }
];

console.log(resolverConflictos(usuario1, usuario2));
// ["Buen", "mundo"]

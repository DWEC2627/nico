
function decodeSpell(spell) {

    const valores = {
        "☽": 1,
        "☾": 5,
        "♁": 10,
        "⚕": 50,
        "⚡": 100
    };

    let total = 0;

    for (let i = 0; i < spell.length; i++) {

        const actual = valores[spell[i]];

        if (actual === undefined) {
            return "NaN";
        }

        const siguiente = valores[spell[i + 1]] || 0;

        if (actual < siguiente) {
            total = total - actual;
        } else {
            total = total + actual;
        }
    }

    return total;
}

// Pruebas
console.log(decodeSpell("☽☾")); // 4
console.log(decodeSpell("♁☽")); // 11
console.log(decodeSpell("☽x")); // NaN

const cupoCata = 8;
const inscritos = 5;

// condicional de cata abirta o llena
// si el numero de cupos es mayor que el numero de inscritos, entonces devuelve "Hay cupos disponibles, abrir reserva",
//si no devuelve "Cata llena, ofrecer lista de espera"

if (cupoCata > inscritos) {
    console.log("Aún hay cupos, abrir reserva");
} else {
    console.log("No hay cupos, ofrecer lista de espera");
}

// operadores de comparacion
8 > 5 // true
3 < 10 // true
8 >= 8 // true
3 <= 2 // false
5 === 5 // true
5 !== 3 // true

const tazasReservadasHoy = 47;
const maxTazasDia = 50;

if (tazasReservadasHoy >= maxTazasDia) {
    console.log("No hay tazas disponibles, ofrecer lista de espera");
} else {
    console.log("Aún hay tazas disponibles, abrir reserva");
}

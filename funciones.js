function calcularPrecio(precioUnitario, cantidad) {
    const total = precioUnitario * cantidad;
    return total;
}
console.log(calcularPrecio(5, 2));
console.log(calcularPrecio(3, 4));
console.log(calcularPrecio(7, 1));

// una funcion que decide

function puedeReservar(cantidad) {
    if (cantidad <=2) {
        return true;
    } else {
        return false;
    }   
}
if (puedeReservar(2)) {
    console.log("Reserva Confirmada");
} else {
    console.log("No se puede reservar");
}

// una funcion parecida, generada por AI

function puedeReservar(cantidad) {
    return cantidad <= 2;
}
if (puedeReservar(2)) {
    console.log("Reserva Confirmada");
} else {
    console.log("No se puede reservar");
}


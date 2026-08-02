function calcularPrecio(precioUnitario, cantidad) {
    const total = precioUnitario * cantidad;
    return total;
}

//function puedeReservar(cantidad) {
  //  return cantidad <= 2;
//}

function puedeReservar(tazasDisponibles) {
    return tazasDisponibles > 0;
}

//const reservarBtn.addEventListener('click', function() {
//    console.log("El usuario hizo click en el botón de reservar.");
//});

const reservarBtn = document.querySelector('#reservar-btn');
const contadorTazas = document.querySelector('#contador-tazas');

reservarBtn.addEventListener("click", function() {
const tazasActuales = Number (contadorTazas.textContent);

if(puedeReservar(tazasActuales)) {
    contadorTazas.textContent = tazasActuales - 1;
    alert ("¡Has reservado una taza! Tazas restantes: " + (tazasActuales - 1));
} else {
    reservarBtn.textContent = "No hay tazas disponibles";
    reservarBtn.disabled = true;
    alert ("Lo sentimos, no hay tazas disponibles para reservar.");
 }
});


const IMPUESTO_TURISMO = 25;

function calcularCostoEstadia(precioPorNoche, cantidadDias) {
  const costoBase = precioPorNoche * cantidadDias;
  return costoBase; 
}

const evaluarDescuentoPorDias = function(montoEstadia, diasTotales) {
  
  if (diasTotales > 5) {
    const descuento = montoEstadia * 0.10;
    alert("Se aplicó un 10% de descuento por estadía prolongada.");
    return montoEstadia - descuento;
  } else {
    alert("No se registran descuentos aplicables para esta cantidad de días.");
    return montoEstadia; 
  }
};


const calcularPrecioFinalConImpuestos = (montoNeto) => montoNeto + (montoNeto * (IMPUESTO_TURISMO / 100));


function iniciarSimulador() {
  alert("¡Bienvenido al Simulador de Presupuesto de Viajes!");

  let continuar = true;

  while (continuar) {
    
    let destino = prompt("Ingrese el nombre del destino (ej: Bariloche, Mendoza, Cordoba):");
    let precioNoche = parseFloat(prompt(`¿Cuál es el precio por noche en ${destino}? ($)`));
    let dias = parseInt(prompt("¿Cuántas noches se va a hospedar?"));

    if (isNaN(precioNoche) || isNaN(dias) || dias <= 0 || precioNoche <= 0) {
      alert("Ingrese valores numéricos válidos mayores a cero.");
      continue; 
    }

    const subtotalEstadia = calcularCostoEstadia(precioNoche, dias);
    
    const estadiaConDescuento = evaluarDescuentoPorDias(subtotalEstadia, dias);
    
    const totalFacturaFinal = calcularPrecioFinalConImpuestos(estadiaConDescuento);

    const mensajeResumen = `
     RESUMEN DE COTIZACIÓN (${destino})
    • Noches reservadas: ${dias}
    • Subtotal bruto: $${subtotalEstadia.toFixed(2)}
    • Total neto (con descuentos): $${estadiaConDescuento.toFixed(2)}
    • Total final (con %${IMPUESTO_TURISMO} de tasas): $${totalFacturaFinal.toFixed(2)}
    `;

    alert(mensajeResumen);
    console.log(mensajeResumen);

    let respuesta = prompt("¿Desea cotizar otro destino? (escriba 'si' para continuar, o cualquier otra tecla para salir)");
    
    if (respuesta.toLowerCase() !== "si") {
      continuar = false; 
    }
  }

  alert("¡Gracias por usar el simulador! Tu presupuesto ha sido guardado con éxito.");
  console.log("SIMULADOR FINALIZADO ");
 }


iniciarSimulador();
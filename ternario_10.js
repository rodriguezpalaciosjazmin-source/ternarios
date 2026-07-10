/*
  Ejercicio 10 - Ternario: Tarifa de parqueadero

  Un parqueadero cobra de forma diferente segun el tipo de vehiculo:
  - Moto:  $2.000 por hora
  - Carro: $5.000 por hora

  Declara una variable "esMoto" con valor true o false,
  y una variable "horas" con la cantidad de horas que el vehiculo estuvo parqueado.
  Usando el operador ternario, calcula la tarifa por hora y luego el total a pagar.
  Imprime el tipo de vehiculo, las horas parqueadas y el total.
*/

// 1. Declaramos las variables del vehículo y el tiempo de parqueo
let esMoto = false;
let horas = 3;

// 2. Usamos el operador ternario para definir el valor de la tarifa por hora ($2000 o $5000)
let tarifaPorHora = esMoto ? 2000 : 5000;

// 3. Calculamos el valor total multiplicando las horas por la tarifa correspondiente
let totalAPagar = horas * tarifaPorHora;

// 4. Identificamos el texto del tipo de vehículo para el mensaje final
let tipoVehiculo = esMoto ? "Moto" : "Carro";

// 5. Imprimimos el tipo de vehículo, las horas y el total en la consola
console.log(`Vehículo: ${tipoVehiculo}`);
console.log(`Horas parqueadas: ${horas}`);
console.log(`Total a pagar: $${totalAPagar}`);
/*
  Ejercicio 5 - Ternario: Precio con descuento VIP

  Una tienda ofrece descuentos segun el tipo de cliente:
  - Cliente VIP:    descuento del 20%
  - Cliente normal: descuento del 5%

  Declara una variable "esVIP" con valor true o false,
  y una variable "precioBase" con el precio original del producto.
  Usando el operador ternario, calcula el porcentaje de descuento,
  later calcula el precio final e imprime ambos valores.
*/

// 1. Declaramos las variables solicitadas
let esVIP = true;
let precioBase = 100000; // Puedes cambiar este valor por el que quieras

// 2. Usamos el operador ternario para definir el porcentaje de descuento (0.20 o 0.05)
let descuento = esVIP ? 0.20 : 0.05;

// 3. Calculamos el precio final restando el descuento al precio base
let precioFinal = precioBase * (1 - descuento);

// 4. Imprimimos ambos valores en la consola
console.log(`Porcentaje de descuento aplicado: ${descuento * 100}%`);
console.log(`Precio final a pagar: $${precioFinal}`);
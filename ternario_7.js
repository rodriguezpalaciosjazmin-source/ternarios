/*
  Ejercicio 7 - Ternario: Disponibilidad de stock

  Una tienda en linea muestra si un producto esta disponible o agotado.
  Declara una variable "unidadesEnStock" con la cantidad de unidades disponibles.
  Usando el operador ternario, asigna a la variable "estadoProducto"
  el mensaje "Disponible" si hay al menos 1 unidad, o "Agotado" si es 0.
  Imprime el nombre del producto y su estado.
*/

// 1. Declaramos las variables del producto y su cantidad en stock
let nombreProducto = "Audífonos Bluetooth";
let unidadesEnStock = 0; // Cambia a 1 o más para probar el estado "Disponible"

// 2. Usamos el operador ternario para verificar si hay existencias (al menos 1)
let estadoProducto = unidadesEnStock >= 1 ? "Disponible" : "Agotado";

// 3. Imprimimos el nombre del producto junto con su estado actual
console.log(`Producto: ${nombreProducto} - Estado: ${estadoProducto}`);
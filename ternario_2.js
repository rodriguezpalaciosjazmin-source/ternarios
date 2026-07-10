/*
  Ejercicio 2 - Ternario: Mayor o menor de edad

  Declara una variable "edad" con un valor numerico.
  Usando el operador ternario, asigna a la variable "estado"
  el texto "mayor de edad" si la edad es >= 18, o "menor de edad" si no.
  Imprime: "La persona es mayor de edad." o "La persona es menor de edad."
*/

// 1. Declaramos la variable "edad" con un valor numérico
let edad = 16;

// 2. Usamos el operador ternario para asignar "mayor de edad" o "menor de edad"
let estado = edad >= 18 ? "mayor de edad" : "menor de edad";

// 3. Imprimimos el mensaje final en la consola
console.log(`La persona es ${estado}.`);
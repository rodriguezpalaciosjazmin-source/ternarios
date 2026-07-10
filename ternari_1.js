/*
  Ejercicio 1 - Ternario: Par o impar

  Declara una variable "numero" con cualquier valor entero.
  Usando el operador ternario, determina si el numero es par o impar
  y guarda el resultado en una variable llamada "resultado".
  Imprime: "El numero X es par." o "El numero X es impar."
  (reemplaza X con el valor de la variable)
*/

// 1. Declaramos la variable "numero" con un valor entero
let numero = 14;

// 2. Usamos el operador ternario para determinar si es par o impar
let resultado = numero % 2 === 0 ? "par" : "impar";

// 3. Imprimimos el mensaje exacto reemplazando la X usando template literals (o concatenación)
console.log(`El numero ${numero} es ${resultado}.`);
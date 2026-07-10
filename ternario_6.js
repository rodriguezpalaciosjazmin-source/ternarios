/*
  Ejercicio 6 - Ternario: Recomendacion por temperatura

  Declara una variable "temperatura" con un valor en grados Celsius.
  Usando el operador ternario, asigna a la variable "recomendacion"
  el mensaje adecuado:
  - Si la temperatura es menor a 15: "Abrigate bien antes de salir."
  - Si no:                            "Puedes salir con ropa ligera."
  Imprime la recomendacion en consola.
*/

// 1. Declaramos la variable "temperatura" con un valor en grados Celsius
let temperatura = 12; // Puedes cambiar este valor para probar ambos casos

// 2. Usamos el operador ternario para asignar la recomendación según los grados
let recomendacion = temperatura < 15 ? "Abrigate bien antes de salir." : "Puedes salir con ropa ligera.";

// 3. Imprimimos la recomendación en la consola
console.log(recomendacion);
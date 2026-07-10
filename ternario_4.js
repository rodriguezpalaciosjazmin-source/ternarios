/*
  Ejercicio 4 - Ternario: El mayor de dos numeros

  Declara dos variables "a" y "b" con valores numericos distintos.
  Usando el operador ternario, determina cual de los dos numeros es mayor
  y guardalo en una variable llamada "mayor".
  Imprime: "El numero mayor es: X"
*/

// 1. Declaramos las dos variables con valores numéricos distintos
let a = 42;
let b = 17;

// 2. Usamos el operador ternario para guardar el número más grande en "mayor"
let mayor = a > b ? a : b;

// 3. Imprimimos el resultado final reemplazando la X
console.log(`El numero mayor es: ${mayor}`);
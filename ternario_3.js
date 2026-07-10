/*
  Ejercicio 3 - Ternario: Aprobo o reprobo

  Declara una variable "nota" con un valor entre 0 y 100.
  La nota minima para aprobar es 60.
  Usando el operador ternario, asigna a la variable "resultado"
  el texto "Aprobo" o "Reprobo" segun corresponda.
  Imprime el resultado junto con la nota obtenida.
*/

// 1. Declaramos la variable "nota" con un valor entre 0 y 100
let nota = 55;

// 2. Usamos el operador ternario para definir si aprobó o reprobó (mínimo 60)
let resultado = nota >= 60 ? "Aprobo" : "Reprobo";

// 3. Imprimimos la nota obtenida junto con el resultado final
console.log(`Nota: ${nota} - ${resultado}`);
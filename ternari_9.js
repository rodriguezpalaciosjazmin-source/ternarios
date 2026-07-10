/*
  Ejercicio 9 - Ternario: Saludo segun hora del dia

  Declara una variable "hora" con un valor entre 0 y 23 (formato 24 horas).
  Usando el operador ternario, asigna el saludo apropiado a la variable "saludo":
  - De 0 a 11:  "Buenos dias"
  - De 12 a 17: "Buenas tardes"
  - De 18 a 23: "Buenas noches"
  Imprime el saludo en consola.

  Pista: puedes encadenar dos operadores ternarios para tres opciones.
*/

// 1. Declaramos la variable "hora" en formato de 24 horas
let hora = 14; // Cambia este valor (ej. 8, 14, 20) para probar los diferentes saludos

// 2. Encadenamos los operadores ternarios para evaluar las tres condiciones
let saludo = hora < 12 ? "Buenos dias" : (hora < 18 ? "Buenas tardes" : "Buenas noches");

// 3. Imprimimos el saludo en la consola
console.log(saludo);
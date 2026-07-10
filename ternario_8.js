/*
  Ejercicio 8 - Ternario: Control de velocidad

  El limite de velocidad en una zona escolar es 30 km/h.
  Declara una variable "velocidad" con la velocidad actual del vehiculo en km/h.
  Usando el operador ternario, asigna a la variable "alerta"
  el mensaje correspondiente:
  - Si la velocidad es mayor a 30: "ALERTA: Exceso de velocidad."
  - Si no:                          "Velocidad dentro del limite."
  Imprime la velocidad y la alerta.
*/

// 1. Declaramos la variable "velocidad" con la velocidad actual del vehículo
let velocidad = 35; // Cambia este valor para probar ambos casos

// 2. Usamos el operador ternario para asignar el mensaje según el límite (30 km/h)
let alerta = velocidad > 30 ? "ALERTA: Exceso de velocidad." : "Velocidad dentro del limite.";

// 3. Imprimimos la velocidad actual junto con el estado de la alerta
console.log(`Velocidad actual: ${velocidad} km/h - ${alerta}`);
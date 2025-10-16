//ejercicio 1
let nota1 = parseFloat(prompt("Ingresa la primera nota (0 a 100):"));
let nota2 = parseFloat(prompt("Ingresa la segunda nota (0 a 100):"));
let nota3 = parseFloat(prompt("Ingresa la tercera nota (0 a 100):"));
let nota4 = parseFloat(prompt("Ingresa la cuarta nota (0 a 100):"));

let promedio = (nota1 + nota2 + nota3 + nota4) / 4;

console.log("El promedio es: " + promedio);

if (promedio >= 90) {
  console.log("Excelente");
} else if (promedio >= 75) {
  console.log("Bueno");
} else if (promedio >= 60) {
  console.log("Regular");
} else {
  console.log("Insuficiente");
}

//ejercicio 2
let tipoPasajero = prompt("Elige el tipo de pasajero: Niño, Adulto o Adulto mayor").toLowerCase();
let edad = parseInt(prompt("Ingresa tu edad:"));
let estudiante = prompt("¿Eres estudiante? (sí o no):").toLowerCase();
let distancia = parseFloat(prompt("¿Cuántos kilómetros recorrerás?:"));
let precioBase;

if (tipoPasajero === "niño") {
  precioBase = 0;
} else if (tipoPasajero === "adulto") {
  precioBase = 0.50;
} else if (tipoPasajero === "adulto mayor") {
  precioBase = 0.30;
} else {
  console.log("Tipo de pasajero no válido. Por favor, elige Niño, Adulto o Adulto mayor.");
  precioBase = 0;
}

let costoFinal = precioBase * distancia;

if (edad < 18) {
  costoFinal *= 0.5;
} else if (edad > 60) {
  costoFinal *= 0.4;
} else if (estudiante === "sí" || estudiante === "si") {
  costoFinal *= 0.75;
}

if (distancia > 30) {
  costoFinal *= 1.10;
}

console.log("Tipo de pasajero: " + tipoPasajero);
console.log("Edad: " + edad);
console.log("Estudiante: " + estudiante);
console.log("Distancia: " + distancia + " km");
console.log("Costo final del viaje: $" + costoFinal.toFixed(2));

//ejercicio 3
let opcion = parseInt(prompt(
  "Menú de Conversión de Unidades:\n" +
  "1. Convertir de Celsius a Fahrenheit\n" +
  "2. Convertir de Fahrenheit a Celsius\n" +
  "3. Convertir de Metros a Kilómetros\n" +
  "4. Convertir de Kilómetros a Metros\n" +
  "Elige una opción (1-4):"
));

let valor = parseFloat(prompt("Ingresa el valor a convertir:"));
let resultado;

switch (opcion) {
  case 1:
    resultado = (valor * 9 / 5) + 32;
    console.log(valor + " °C equivalen a " + resultado.toFixed(2) + " °F");
    break;
  case 2:
    resultado = (valor - 32) * 5 / 9;
    console.log(valor + " °F equivalen a " + resultado.toFixed(2) + " °C");
    break;
  case 3:
    resultado = valor / 1000;
    console.log(valor + " metros equivalen a " + resultado.toFixed(3) + " kilómetros");
    break;
  case 4:
    resultado = valor * 1000;
    console.log(valor + " kilómetros equivalen a " + resultado.toFixed(2) + " metros");
    break;
  default:
    console.log("Opción no válida. Por favor elige una opción entre 1 y 4."); 
}

//ejercicio4
let total = parseFloat(prompt("Ingresa el precio total de tu compra:"));
let tarjeta = prompt("¿Tienes tarjeta de cliente frecuente? (sí o no):").toLowerCase();
let mensaje = "";

if (total > 500) {
  total *= 0.90;
  mensaje = "Se aplicó un 10% de descuento.";

  if (tarjeta === "sí" || tarjeta === "si") {
    total *= 0.95; 
    mensaje = "Se aplicó un 10% de descuento + 5% adicional por tarjeta.";
  }

} else if (total <= 100) {
  total *= 1.05;
  mensaje = "El total es menor o igual a 100, se aplicó un recargo del 5%.";
} else {
  mensaje = "No se aplicó ningún descuento.";
}
console.log(mensaje);
console.log("Precio final a pagar: $" + total.toFixed(2));

//ejercicio 5
let nacimiento = parseInt(prompt("Ingresa tu año de nacimiento:"));
let actual = parseInt(prompt("Ingresa el año actual:"));
let cumplio = prompt("¿Ya cumpliste años este año? (sí o no):").toLowerCase();

let edad1 = actual - nacimiento;

if (cumplio === "no") {
  edad1 -= 1;
}

let mensaje2 = "";

if (edad1 < 18) {
  mensaje2 = "Eres menor de edad.";
} else if (edad1 >= 18 && edad <= 30) {
  mensaje2 = "Eres un adulto joven.";
} else if (edad1 >= 31 && edad <= 59) {
  mensaje2 = "Eres un adulto.";
} else if (edad1 >= 60) {
  mensaje2 = "Eres un adulto mayor.";
} else {
  mensaje2 = "Edad no válida.";
}

console.log("Tu edad es: " + edad1 + " años.");
console.log(mensaje2);



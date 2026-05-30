/*
var se utiliza para declarar variables globales o locales y se puede reasignar su valor posteriormente. let se utiliza para declarar variables que pueden ser reasignadas pero no redeclaradas dentro del ambito.
const se utiliza para declarar variables cuyo valor no pude ser reasignado despues de su asignacion.
*/

var nombre; // declarar una variable con
nombre = "Juan"; // asignar un valor a la variable

var apellido = "Perez"; // declarar y asignar una variable en la misma linea

console.log(nombre); // Imprime "juan"

console.log(edad); // Imprime 30

edad = 31; // reasignar un valor a la variable edad
console.log(edad); // Imprime 31

const PI = 3.1416; // declarar una constante
console.log(PI); // Imprime 3.1416

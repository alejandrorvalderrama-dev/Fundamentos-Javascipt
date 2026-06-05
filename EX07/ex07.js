// Solicitar el país y la edad
let pais = prompt("Ingrese su país de procedencia:");
let edad = parseInt(prompt("Ingrese su edad:"));

// Verificar ciudadanía
if (pais.toLowerCase() === "colombia" && edad >= 18) {
    document.writeln("Eres ciudadano del país de Colombia.<br>");
} else {
    document.writeln("NO eres ciudadano del país de Colombia.<br>");
}

// Solicitar día, mes y año
let day = parseInt(prompt("Digite el día en números:"));
let month = parseInt(prompt("Digite el mes en números:"));
let year = parseInt(prompt("Digite el año en números:"));

// Validar que los valores sean numéricos
if (isNaN(day) || isNaN(month) || isNaN(year)) {
    document.writeln("Ingrese los valores en números.");
} else if (month >= 1 && month <= 3) {
    document.writeln("Pertenece al primer trimestre del año.");
} else {
    document.writeln("No pertenece al primer trimestre del año.");
}
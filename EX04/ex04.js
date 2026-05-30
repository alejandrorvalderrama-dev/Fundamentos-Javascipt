let nombre, edad, direccion, movil, email; // se pueden declarar varias variables del mismo tipo.

// prompt es una palabra reservada en javascript que despliega una funcion y sale un mensaje de tipo alert para el usuario.

nombre = prompt("Ecsriba sunombre: "); // pedir datos al usuario.
document.write("bienvenido: ", +nombre);
console.log("bienvenido: ", nombre);

edad = prompt("escriba su edad: "); // pedir datos al usuario.
document.write("su edad es: ", +edad, "<br>");
console.log("su edad es: ", edad);

direccion = prompt("escriba su direccion: "); // pedir datos al usuario.
document.write("su direccion es: ", +direccion, "<br>");
console.log("su direccion es: ", direccion);

movil = prompt("escriba su numero de movil: "); // pedir datos al usuario.
document.write("su numero de movil es: ", +movil, "<br>");
console.log("su numero de movil es: ", movil);

email = prompt("escriba su email: "); // pedir datos al usuario.
document.write("su email es: ", +email, "<br>");
console.log("su email es: ", email);

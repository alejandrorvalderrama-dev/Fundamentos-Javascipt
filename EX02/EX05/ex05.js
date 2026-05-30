// operadores matemáticos

let a, b;
let c, d;

let suma, resta, mult, div, residuo, potencia;

// obtener datos atraves del usuario
a = prompt(" ingrese un numero: ");
b = prompt(" ingrese otro numero: ");

//Resultados de las operaciones

suma = a + b; // Aqu la operacion da un error debido a que se concatean los datos
document.write("La suma es: ", suma, "<br>");

resta = a - b;
document.write("<br> La resta es: ", resta);
console.log("La resta es: ", resta);

mult = a * b;
document.write("<br> La resta es: ", mult);
console.log("La resta es: ", mult);

div = a / b;
document.write("<br> La resta es: ", div);
console.log("La resta es: ", div);

residuo = a % b;
document.write("<br> La resta es: ", residuo);
console.log("La resta es: ", residuo);

potencia = a ** b;
document.write("<br> La resta es: ", potencia);
console.log("La resta es: ", potencia);

//obtener datos a travez del usuario
c = perseint(promnt(" ingrese un numero: "));
d = parseFloat(prompt(" ingrese otro numero: "));

suma = c + d;
resta = c - d;
mult = c * d;
div = c / d;
residuo = c % d;
potencia = c ** d;

document.writeln(
  "los resultadps de las operaciones son: ",
  "suma: ",
  suma,
  "<br>",
  "resta: ",
  resta,
  "<br>",
  "multiplicacion: ",
  mult,
  "<br>",
  "division: ",
  div,
  "<br>",
  "residuo",
  residuo,
  "<br>",
  "potencia",
  potencia,
  "<br>",
);

console.log(
  "las operaciones resueltas son: ",
  "suma: ",
  suma,
  "resta: ",
  resta,
  "multiplicacion: ",
  mult,
  "division: ",
  div,
  "residuo",
  residuo,
  "potencia",
  potencia,
);

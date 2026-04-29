//1. Conversor de Temperatura:

function converterTemperatura(celsius) {
    let fahrenheit = (celsius * 9/5) + 32;
    return fahrenheit;
}

let temperaturaCelsius = 25;
let resultado = converterTemperatura(temperaturaCelsius);

console.log(resultado);

//2. Calculadora de IMC:


function calcularIMC(peso, altura) {
   return peso / (altura * altura);
}

let peso = 70;
let altura = 1.75;
let imc = calcularIMC(peso, altura);

console.log("Seu IMC é:", imc.toFixed(2));

//3. Verificador de Números Pares/Ímpares:

function verificar(numero){
    if (numero % 2 == 0){
        return "Par";
    } else {
        return "Ímpar";
          }
}

let numero = 7;
console.log(verificar(numero));

//4. Gerador de Tabuada:

function tabuada(numeroT) {
   for (let i = 1; i <= 10; i++) {
      console.log(numeroT + " x " + i + " = " + (numeroT * i));
   }
}

let numeroT = 5;
tabuada(numeroT);

//5. Contador de Vogais:

function contarVogais(texto) {
   let contador = 0;

   for (let i = 0; i < texto.length; i++) {
      if ("aeiou".includes(texto[i])) {
         contador++;
      }
   }

   return contador;
}

let texto = "rafael";
console.log(contarVogais(texto));

//6. Inversor de String:

function inverter(textoI) {
   return textoI.split("").reverse().join("");
}

let textoI = "javascript";
console.log(inverter(textoI));

//7. Calculadora de Média:
 
function media(lista) {
   let soma = 0;

   for (let i = 0; i < lista.length; i++) {
      soma += lista[i];
   }

   return soma / lista.length;
}

let numeros = [10, 8, 7];
console.log(media(numeros));

//8. Gerador de Números Aleatórios:

function aleatorio(min, max) {
   return Math.floor(Math.random() * (max - min + 1)) + min;
}

let min = 1;
let max = 100;

console.log(aleatorio(min, max));

//9. Verificador de Palíndromo:

function palindromo(textoP) {
   textoP = textoP.toLowerCase();

   let invertida = textoP.split("").reverse().join("");

   if (textoP == invertida) {
      return "É palíndromo";
   } else {
      return "Não é palíndromo";
   }
}

let textoP = "arara";
console.log(palindromo(textoP));

//10. Conversor de Moedas:

function converter(valor, taxa) {
   return valor / taxa;
}

let valor = 100;
let taxa = 5.20;

console.log(converter(valor, taxa));
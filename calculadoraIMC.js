function calcularIMC() {

let peso = parseFloat(prompt("Digite seu peso em kg: "));
let altura = parseFloat(prompt("Digite sua atura em metros (ex: 1.70): "));

 if (isNaN(peso) || isNaN(altura) || altura <= 0) {
        alert("Por favor, insira valores válidos.");
        return;
    }

let imc = peso / (altura * altura);
let classificacao = "";
let grau = "";


 if (imc < 18.5) {
        classificacao = "Magreza";
        grau = "0";
    } else if (imc < 25) {
        classificacao = "Normal";
        grau = "0";
    } else if (imc < 30) {
        classificacao = "Sobrepeso";
        grau = "I";
    } else if (imc < 40) {
        classificacao = "Obesidade";
        grau = "II";
    } else {
        classificacao = "Obesidade Grave";
        grau = "III";
    }

    console.log(
  "Seu IMC é: " + imc.toFixed(2) +
  "\nClassificação: " + classificacao +
  "\nGrau: " + grau
);

}




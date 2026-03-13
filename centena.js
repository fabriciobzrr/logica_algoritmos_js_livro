const numero = 100

if (numero <= 99 || numero >= 1000) {
  console.log("Não é uma centena.")
  return
}

// Armazena a quantidade de vezes que o número é divisivel por 100
const num1 = Math.floor(numero / 100)
// console.log(num1);

// Pega o resto da divisão do número por 100
const resto = numero % 100
// console.log(resto)

// Pega o valor da variavel resto divide por 10
// Armazenando a quantidade de vezes que o resto é divisivel por 10
const num2 = Math.floor(resto / 10)
// console.log(num2)

// Pega o resto da divisão por 10 da variavel resto
const num3 = resto % 10
// console.log(num3)

const list = [num1, num2, num3]
console.log("A" + list[2])

let aux = ""
for (let i = list.length; i > 0; i--) {
  aux += list[i - 1]
}
console.log("Resultado: " + aux)

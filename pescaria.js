const entrada = 20
const pessoas = 5
const peixes = 5
const valorExtra = 12

let resultado
if (peixes > pessoas) {
  resultado = pessoas * entrada + (peixes - pessoas) * valorExtra
  console.log("Total: R$" + resultado.toFixed(2))
} else {
  resultado = peixes * entrada
  console.log("Total: R$" + resultado.toFixed(2))
}

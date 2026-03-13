const total = 90
const parcelaMinima = 20.0
const vezes = Math.floor(total / parcelaMinima)
const parcela = vezes == 0 ? 1 : vezes > 6 ? 6 : vezes
const result = total / parcela

console.log(`Valor total da compra R$${total.toFixed(2)}`)
console.log(`Parcelamento: ${parcela} parcelas de R$${result.toFixed(2)}`)

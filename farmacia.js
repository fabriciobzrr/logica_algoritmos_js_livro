const total = 110.5

const calc = Math.floor(total / 20)
const parcela = calc == 0 ? 1 : calc > 6 ? 6 : calc
const resultado = total / parcela
console.log(`${parcela}x de R$${resultado.toFixed(2)}`)

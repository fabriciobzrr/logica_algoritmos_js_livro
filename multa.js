const velPer = 80
const velCon = 90
const multa = velPer * 0.2 + velPer

if (velCon < 80) {
  console.log("Sem multa")
} else if (velCon <= multa) {
  console.log("Multa leve")
} else {
  console.log("Multa grave")
}

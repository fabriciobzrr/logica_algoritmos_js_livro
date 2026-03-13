const pessoas = 4;
const peixes = 5;

let total;
if (peixes >= pessoas) {
  total = (pessoas * 20) + ((peixes - pessoas) * 12);
  console.log("Total: R$" + total.toFixed(1));
} else {
  total = peixes * pessoas;
  console.log("Total: R$" + total.toFixed(1));
}


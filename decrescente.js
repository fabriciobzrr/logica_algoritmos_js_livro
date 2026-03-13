const frm = document.querySelector(".frm")
const result = document.querySelector(".result p")

frm.addEventListener("submit", (e) => {
  e.preventDefault()

  const num = Number(frm.numb.value)

  let resp = ""
  for (let i = num; i > 0; i--) {
    resp += `${i}, `
  }

  result.textContent = resp
})

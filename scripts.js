function tabuada() {
    n = document.getElementById("numero")
    x = n.value
    res = document.getElementById("resultado")
    res.innerHTML=''
  for (i = 1; i <= 10; i++) {
    item = document.createElement('option')
    item.text =`${x} x ${i} = ${x*i}`
    res.appendChild(item)
  }}
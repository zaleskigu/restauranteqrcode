let carrinho = []

function add(item){
  carrinho.push(item)
}

function enviar(){
  let mesa = document.getElementById("mesa").value

  fetch('/pedido', {
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body: JSON.stringify({mesa, itens:carrinho})
  })

  alert("Pedido enviado!")
  carrinho = []
}
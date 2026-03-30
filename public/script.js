let carrinho = []

function add(item){
  carrinho.push(item)
}

function enviar(){
  let mesa = document.getElementById("mesa").value
  let nome = document.getElementById("nome").value || "Cliente"

  let total = carrinho.reduce((soma, item) => soma + item.preco, 0)

  fetch('/pedido', {
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body: JSON.stringify({
      nome,
      mesa,
      itens: carrinho,
      total
    })
  })
  .then(res => res.json())
  .then(data => {
    if(data.ok){
      alert("Pedido enviado!")
      carrinho = []
    } else {
      alert("Erro ao enviar pedido")
    }
  })
}
const express = require('express')
const cors = require('cors')

const app = express()

app.use(cors())
app.use(express.json())
app.use(express.static('public'))

let pedidos = []
let caixa = []

/* =========================
   RECEBER PEDIDO (CLIENTE)
========================= */
app.post('/pedido', (req, res) => {

  const { nome, mesa, itens, total } = req.body

  // Validação básica
  if(!nome || !mesa || !itens || itens.length === 0){
    return res.status(400).json({ erro: "Dados inválidos" })
  }

  const pedido = {
    nome,
    mesa,
    itens,
    total
  }

  console.log("📥 Novo pedido:", pedido)

  pedidos.push(pedido)

  res.json({ ok: true })
})

/* =========================
   LISTAR PEDIDOS (COZINHA)
========================= */
app.get('/pedidos', (req, res) => {
  res.json(pedidos)
})

/* =========================
   FINALIZAR (COZINHA → CAIXA)
========================= */
app.post('/finalizar', (req, res) => {

  const { index } = req.body

  if(index >= 0 && index < pedidos.length){

    const pedido = pedidos[index]

    caixa.push(pedido)
    pedidos.splice(index, 1)

    console.log("🍳 Pedido enviado pro caixa:", pedido)

    return res.json({ ok: true })
  }

  res.status(400).json({ erro: "Pedido não encontrado" })
})

/* =========================
   LISTAR CAIXA
========================= */
app.get('/caixa', (req, res) => {
  res.json(caixa)
})

/* =========================
   PAGAR (REMOVE DO CAIXA)
========================= */
app.post('/pagar', (req, res) => {

  const { index } = req.body

  if(index >= 0 && index < caixa.length){

    const pago = caixa[index]

    caixa.splice(index, 1)

    console.log("💰 Pedido pago:", pago)

    return res.json({ ok: true })
  }

  res.status(400).json({ erro: "Pedido não encontrado no caixa" })
})

/* =========================
   INICIAR SERVIDOR
========================= */
const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
  console.log("🚀 Servidor rodando na porta", PORT)
})
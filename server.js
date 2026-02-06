import express from 'express'

const server = express()
const PORT = 3333

server.get('/', (req, res) => {
    res.json({ mensagem: 'Deus é bom' })
})

server.listen(3333, () => {
    console.log(`Servidor rodando em http://localhost:3333`)
})


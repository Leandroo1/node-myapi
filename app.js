// Importa o módulo Express (para criar o servidor)
const express = require('express');

// Cria a aplicação Express
const app = express();

// Define a porta do servidor
const port = 8080;

// Permite que o servidor entenda JSON no corpo das requisições
app.use(express.json());

// Nosso "banco de dados" fake (um array na memória)
let items = [
  { id: 1, name: 'Item 1' },
  { id: 2, name: 'Item 2' }
];

// ============================
// ROTAS DA API
// ============================

// 1️⃣ Rota GET - listar todos os itens
app.get('/api/items', (req, res) => {
  res.json(items);
});

// 2️⃣ Rota GET - buscar um item específico pelo ID
app.get('/api/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const item = items.find(i => i.id === id);

  if (!item) {
    return res.status(404).json({ message: 'Item não encontrado' });
  }

  res.json(item);
});

// 3️⃣ Rota POST - criar um novo item
app.post('/api/items', (req, res) => {
  const newItem = {
    id: items.length + 1,
    name: req.body.name
  };

  items.push(newItem);
  res.status(201).json(newItem);
});

// 4️⃣ Rota PUT - atualizar um item existente
app.put('/api/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const item = items.find(i => i.id === id);

  if (!item) {
    return res.status(404).json({ message: 'Item não encontrado' });
  }

  item.name = req.body.name;
  res.json(item);
});

// 5️⃣ Rota DELETE - deletar um item
app.delete('/api/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  items = items.filter(i => i.id !== id);

  res.json({ message: 'Item deletado com sucesso' });
});

// ============================
// Inicia o servidor
// ============================
app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});

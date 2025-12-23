pimentel@spot-6ZLSQR3-N:~/myapi/node_modules$ ls
accepts                  es-define-property  hasown             on-finished     side-channel
body-parser              es-errors           http-errors        once            side-channel-list
bytes                    es-object-atoms     iconv-lite         parseurl        side-channel-map
call-bind-apply-helpers  escape-html         inherits           path-to-regexp  side-channel-weakmap
call-bound               etag                ipaddr.js          proxy-addr      statuses
content-disposition      express             is-promise         qs              toidentifier
content-type             finalhandler        math-intrinsics    range-parser    type-is
cookie                   forwarded           media-typer        raw-body        unpipe
cookie-signature         fresh               merge-descriptors  router          vary
debug                    function-bind       mime-db            safe-buffer     wrappy
depd                     get-intrinsic       mime-types         safer-buffer
dunder-proto             get-proto           ms                 send
ee-first                 gopd                negotiator         serve-static
encodeurl                has-symbols         object-inspect     setprototypeof
pimentel@spot-6ZLSQR3-N:~/myapi/node_modules$
const express = require('express');

const app = express();

// Definir a porta do servidor
const port = 8080;

app.use(express.json());

let items = [
  { id: 1, name: 'Item 1' },
  { id: 2, name: 'Item 2' }
];

// ============================
// ROTAS DA API
// ============================

//istar todos os itens
app.get('/api/items', (req, res) => {
  res.json(items);
});

//buscar um item 
app.get('/api/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const item = items.find(i => i.id === id);

  if (!item) {
    return res.status(404).json({ message: 'Item não encontrado' });
  }

  res.json(item);
});

//criar um novo item
app.post('/api/items', (req, res) => {
  const newItem = {
    id: items.length + 1,
    name: req.body.name
  };

  items.push(newItem);
  res.status(201).json(newItem);
});

// atualizar um item existente
app.put('/api/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const item = items.find(i => i.id === id);

  if (!item) {
    return res.status(404).json({ message: 'Item não encontrado' });
  }

  item.name = req.body.name;
  res.json(item);
});

//deletar um item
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

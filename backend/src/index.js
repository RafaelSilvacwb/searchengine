const express = require('express');
const cors = require('cors');

const { loadData } = require('./dataLoader');
const { search } = require('./searchEngine');

const app = express();

app.use(cors());
app.use(express.json());

// Rota inicial só para testar
app.get('/', (req, res) => {
  res.send('Servidor funcionando!');
});

// Rota de busca
app.get('/search', (req, res) => {
  const query = req.query.q;

  if (!query) {
    return res.status(400).json({ error: 'Você precisa digitar algo para buscar.' });
  }

  const data = loadData();
  const results = search(query, data);

  res.json({
    query: query,
    total: results.length,
    results: results
  });
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
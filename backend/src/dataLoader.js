const fs = require('fs');
const path = require('path');

function loadData() {
  // Caminho até o arquivo base.json
  const filePath = path.join(__dirname, '../../data/base.json');

  // Lê o arquivo como texto
  const raw = fs.readFileSync(filePath, 'utf8');

  // Transforma o texto em objetos JavaScript
  return JSON.parse(raw);
}

module.exports = { loadData };
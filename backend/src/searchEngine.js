// Função para deixar tudo minúsculo e sem acentos
function normalize(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

// Função principal de busca
function search(query, data) {
  const q = normalize(query);

  // Para cada item da base, calculamos um "score"
  const results = data
    .map(item => {
      const title = normalize(item.title);
      const description = normalize(item.description);

      let score = 0;

      // Se o título contém o termo, vale mais pontos
      if (title.includes(q)) score += 2;

      // Se a descrição contém o termo, vale menos pontos
      if (description.includes(q)) score += 1;

      return { ...item, score };
    })
    // Mantém só os itens que têm score maior que zero
    .filter(item => item.score > 0)
    // Ordena do mais relevante para o menos relevante
    .sort((a, b) => b.score - a.score);

  return results;
}

module.exports = { search };
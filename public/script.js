const catalogo = [
    { id: 1, titulo: "Matrix", tipo: "filme", ano: 1999, generos: ["Ficção", "Ação"], nota: 9.5, assistido: true },
    { id: 2, titulo: "Breaking Bad", tipo: "serie", ano: 2008, generos: ["Crime", "Drama"], nota: 9.8, assistido: true },
    { id: 3, titulo: "Interestelar", tipo: "filme", ano: 2014, generos: ["Ficção"], nota: 8.9, assistido: true },
    { id: 4, titulo: "O Menu", tipo: "filme", ano: 2022, generos: ["Suspense"], nota: 7.2, assistido: false },
    { id: 5, titulo: "The Bear", tipo: "serie", ano: 2022, generos: ["Drama", "Comédia"], nota: 8.5, assistido: false },
    { id: 6, titulo: "O Show de Truman", tipo: "filme", ano: 1998, generos: ["Drama"], nota: 9.1, assistido: false }
];

console.log(catalogo);
console.log("Primeiro:", catalogo[0].titulo);
console.log("Ano último:", catalogo[catalogo.length - 1].ano);
console.log("Gênero:", catalogo[2].generos[1] || "Não possui segundo gênero");

catalogo.forEach(i => console.log(`- [${i.tipo}] ${i.titulo} (${i.ano})`));

const titulosEmCaixaAlta = catalogo.map(i => i.titulo.toUpperCase());
console.log(titulosEmCaixaAlta);

const naoAssistidos = catalogo.filter(i => !i.assistido);
console.log("Total não assistidos:", naoAssistidos.length);

const notaAlta = catalogo.find(i => i.nota >= 9);
console.log(notaAlta ? `Top: ${notaAlta.titulo}` : "Nenhum nota 9+");

const mediaGeral = catalogo.reduce((a, b) => a + b.nota, 0) / catalogo.length;
const assistidos = catalogo.filter(i => i.assistido);
const mediaAssistidos = assistidos.reduce((a, b) => a + b.nota, 0) / assistidos.length;

console.log("Média Geral:", mediaGeral.toFixed(2));
console.log("Média Assistidos:", mediaAssistidos.toFixed(2));

console.log("Antes de 2000?", catalogo.some(i => i.ano < 2000));
console.log("Todos com gênero?", catalogo.every(i => i.generos.length > 0));

const ranking = [...catalogo].sort((a, b) => b.nota - a.nota).slice(0, 3);

document.getElementById("output").innerHTML = `
    <p>Total itens: ${catalogo.length}</p>
    <p>Filmes: ${catalogo.filter(i => i.tipo === "filme").length} | Séries: ${catalogo.filter(i => i.tipo === "serie").length}</p>
    <p>Não assistidos: ${naoAssistidos.length}</p>
    <p>Média: ${mediaGeral.toFixed(2)}</p>
    <p><strong>Top 3:</strong></p>
    ${ranking.map(r => `<li>${r.titulo} (${r.nota})</li>`).join('')}
`;
// Versão de terminal: pede as notas, mostra os alunos em ordem crescente de média
// e o total de aprovados e reprovados.
// Uso: npm start

const prompt = require('prompt-sync')({ sigint: true });
const {
  NOTA_MINIMA,
  NOTA_MAXIMA,
  notaValida,
  avaliarTurma,
  ordenarPorMedia,
  contarSituacoes,
  formatarMedia,
} = require('./notas');

function lerNumero(pergunta) {
  // Aceita vírgula ou ponto como separador decimal.
  const texto = String(prompt(pergunta) ?? '').trim();
  // Enter vazio não pode virar nota 0.
  return texto === '' ? Number.NaN : Number(texto.replace(',', '.'));
}

function lerQuantidadeDeAlunos() {
  for (;;) {
    const quantidade = lerNumero('Digite o número de alunos: ');
    if (Number.isInteger(quantidade) && quantidade > 0) return quantidade;
    console.log('  Digite um número inteiro maior que zero.');
  }
}

function lerNota(descricao) {
  for (;;) {
    const nota = lerNumero(`Digite ${descricao}: `);
    if (notaValida(nota)) return nota;
    console.log(`  A nota precisa estar entre ${NOTA_MINIMA} e ${NOTA_MAXIMA}.`);
  }
}

const quantidade = lerQuantidadeDeAlunos();
const notas = [];
for (let i = 1; i <= quantidade; i++) {
  notas.push({
    av1: lerNota(`a AV1 do aluno ${i}`),
    av2: lerNota(`a AV2 do aluno ${i}`),
  });
}

const alunos = ordenarPorMedia(avaliarTurma(notas));
const { aprovados, reprovados } = contarSituacoes(alunos);

console.log('\nResultado (ordem crescente de média)');
for (const a of alunos) {
  console.log(`Aluno ${a.aluno} | Média: ${formatarMedia(a.media)} | ${a.situacao}`);
}
console.log(`\nTotal de aprovados: ${aprovados}`);
console.log(`Total de reprovados: ${reprovados}`);

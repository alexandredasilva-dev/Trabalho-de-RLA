// Regras do trabalho de Raciocínio Lógico e Algoritmos (RLA):
// média de duas avaliações, situação de cada aluno, ordenação por média
// (bubble sort) e total de aprovados e reprovados.
//
// Funções puras, sem entrada nem saída: o mesmo arquivo serve para a versão
// de terminal (main.js), para a página (index.html) e para os testes.
// Fica dentro de uma função para não espalhar nomes globais no navegador.

(() => {
const NOTA_MINIMA = 0;
const NOTA_MAXIMA = 10;
// Regra do trabalho: aprovado com média MAIOR que 5.
const MEDIA_PARA_APROVAR = 5;

function notaValida(nota) {
  return Number.isFinite(nota) && nota >= NOTA_MINIMA && nota <= NOTA_MAXIMA;
}

function calcularMedia(av1, av2) {
  if (!notaValida(av1) || !notaValida(av2)) {
    throw new RangeError(`As notas precisam estar entre ${NOTA_MINIMA} e ${NOTA_MAXIMA}.`);
  }
  return (av1 + av2) / 2;
}

function situacao(media) {
  return media > MEDIA_PARA_APROVAR ? 'Aprovado' : 'Reprovado';
}

// Monta a lista de alunos (numerados a partir de 1) a partir das notas.
function avaliarTurma(notas) {
  return notas.map(({ av1, av2 }, indice) => {
    const media = calcularMedia(av1, av2);
    return { aluno: indice + 1, av1, av2, media, situacao: situacao(media) };
  });
}

// Bubble sort em ordem crescente de média. Não altera a lista recebida.
// A cada passada o maior valor "sobe" para o fim, então a parte já ordenada
// não é comparada de novo; se uma passada não troca nada, a lista já está pronta.
function ordenarPorMedia(alunos) {
  const lista = [...alunos];
  for (let passada = 0; passada < lista.length - 1; passada++) {
    let trocou = false;
    for (let j = 0; j < lista.length - 1 - passada; j++) {
      if (lista[j].media > lista[j + 1].media) {
        [lista[j], lista[j + 1]] = [lista[j + 1], lista[j]];
        trocou = true;
      }
    }
    if (!trocou) break;
  }
  return lista;
}

function contarSituacoes(alunos) {
  const aprovados = alunos.filter((a) => a.situacao === 'Aprovado').length;
  return { aprovados, reprovados: alunos.length - aprovados };
}

function formatarMedia(media) {
  return media.toFixed(1).replace('.', ',');
}

const Notas = {
  NOTA_MINIMA,
  NOTA_MAXIMA,
  MEDIA_PARA_APROVAR,
  notaValida,
  calcularMedia,
  situacao,
  avaliarTurma,
  ordenarPorMedia,
  contarSituacoes,
  formatarMedia,
};

// No Node (terminal e testes) exporta; no navegador fica disponível como window.Notas.
if (typeof module !== 'undefined' && module.exports) {
  module.exports = Notas;
} else {
  globalThis.Notas = Notas;
}
})();

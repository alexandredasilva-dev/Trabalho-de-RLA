const test = require('node:test');
const assert = require('node:assert/strict');
const {
  notaValida,
  calcularMedia,
  situacao,
  avaliarTurma,
  ordenarPorMedia,
  contarSituacoes,
  formatarMedia,
} = require('./notas');

test('média é a soma das duas avaliações dividida por 2', () => {
  assert.equal(calcularMedia(6, 9), 7.5);
  assert.equal(calcularMedia(0, 10), 5);
});

test('notas fora de 0 a 10 ou não numéricas são recusadas', () => {
  assert.equal(notaValida(10), true);
  assert.equal(notaValida(0), true);
  assert.equal(notaValida(-1), false);
  assert.equal(notaValida(10.5), false);
  assert.equal(notaValida(Number.NaN), false);
  assert.throws(() => calcularMedia(11, 5), RangeError);
});

test('aprovado só com média maior que 5', () => {
  assert.equal(situacao(5.1), 'Aprovado');
  assert.equal(situacao(5), 'Reprovado');
  assert.equal(situacao(2), 'Reprovado');
});

test('bubble sort ordena por média crescente e mantém aluno e situação juntos', () => {
  const turma = avaliarTurma([
    { av1: 9, av2: 9 },
    { av1: 2, av2: 4 },
    { av1: 7, av2: 5 },
  ]);
  const ordenada = ordenarPorMedia(turma);
  assert.deepEqual(
    ordenada.map((a) => [a.aluno, a.media, a.situacao]),
    [
      [2, 3, 'Reprovado'],
      [3, 6, 'Aprovado'],
      [1, 9, 'Aprovado'],
    ],
  );
});

test('ordenação não altera a lista original e aceita lista vazia ou de um aluno', () => {
  const turma = avaliarTurma([
    { av1: 8, av2: 8 },
    { av1: 1, av2: 1 },
  ]);
  ordenarPorMedia(turma);
  assert.equal(turma[0].aluno, 1);
  assert.deepEqual(ordenarPorMedia([]), []);
  assert.equal(ordenarPorMedia(turma.slice(0, 1)).length, 1);
});

test('conta aprovados e reprovados', () => {
  const turma = avaliarTurma([
    { av1: 10, av2: 10 },
    { av1: 5, av2: 5 },
    { av1: 6, av2: 6 },
  ]);
  assert.deepEqual(contarSituacoes(turma), { aprovados: 2, reprovados: 1 });
});

test('média formatada com uma casa e vírgula', () => {
  assert.equal(formatarMedia(7.25), '7,3');
  assert.equal(formatarMedia(5), '5,0');
});

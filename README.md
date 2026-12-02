# Médias da turma — Trabalho de RLA

Trabalho da disciplina **Raciocínio Lógico e Algoritmos** (Análise e Desenvolvimento de Sistemas, UNIFOR).

O programa lê as notas de AV1 e AV2 de cada aluno, calcula a média, define a situação (**aprovado com média maior que 5**), **ordena os alunos por média com bubble sort** e mostra o total de aprovados e reprovados.

## Como usar

**No navegador:** abra o `index.html` (não precisa instalar nada).

**No terminal** (Node.js 18+):

```bash
npm install
npm start
```

```
Digite o número de alunos: 3
Digite a AV1 do aluno 1: 9
...
Resultado (ordem crescente de média)
Aluno 2 | Média: 3,0 | Reprovado
Aluno 3 | Média: 6,0 | Aprovado
Aluno 1 | Média: 9,0 | Aprovado

Total de aprovados: 2
Total de reprovados: 1
```

**Testes:**

```bash
npm test
```

## Organização

| Arquivo | O que faz |
|---|---|
| `notas.js` | Regras: média, situação, bubble sort e contagem. Funções puras, usadas pelas duas versões e pelos testes |
| `main.js` | Versão de terminal (entrada com `prompt-sync`, valida e pede de novo se a nota for inválida) |
| `index.html` | Versão no navegador, com formulário e tabela de resultado |
| `notas.test.js` | Testes com `node:test` |

## O que o algoritmo usa

- Vetores (listas) e laços `for`
- Estrutura de decisão (`if`/`else`) para a situação do aluno
- **Bubble sort**: compara vizinhos e troca quando estão fora de ordem; a cada passada o maior vai para o fim, então a parte já ordenada não é comparada de novo, e o laço para cedo se uma passada não trocar nada
- Validação de entrada: notas de 0 a 10, aceitando vírgula ou ponto

## Autor

**Alexandre da Silva** — [GitHub](https://github.com/alexandredasilva-dev) · [LinkedIn](https://www.linkedin.com/in/alexandredasilva-dev)

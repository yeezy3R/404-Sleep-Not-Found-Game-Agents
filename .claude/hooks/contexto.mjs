// SessionStart: dá ao Claude o contexto do momento - relógio da game jam, estado do projeto (notas do Obsidian em
// docs/memoria/), branch, alterações por guardar e lições aprendidas. Assim o Claude não precisa
// de explorar o código para perceber em que ponto está o projeto, o que poupa tokens.
// Numa game jam (docs/jam.md), mostra primeiro o relógio: bloco atual e tempo que falta.
import path from "node:path";
import { readFileSync, existsSync } from "node:fs";
import { lerEntrada, raizProjeto, existe, correr } from "./lib.mjs";
import { relogioJam } from "./jam.mjs";

const entrada = lerEntrada();
const raiz = raizProjeto(entrada);
const partes = [];

const jam = relogioJam(raiz);
if (jam) partes.push(jam);

const notaEstado = path.join(raiz, "docs", "memoria", "estado.md");
if (existsSync(notaEstado)) {
  const texto = readFileSync(notaEstado, "utf8").trim();
  const max = 3000;
  const corpo = texto.length > max ? `${texto.slice(0, max)}\n... (nota cortada: lê docs/memoria/estado.md)` : texto;
  const linhas = texto.split("\n").length;
  if (linhas > 40) {
    partes.push(`Aviso: docs/memoria/estado.md tem ${linhas} linhas (máximo 40). Resume-o nesta sessão: é lido em todas as sessões.`);
  }
  partes.push(
    `Estado do projeto (docs/memoria/estado.md):\n${corpo}\n\n` +
      "Antes de explorar o código, vê docs/memoria/estrutura.md (onde está cada coisa) e " +
      "docs/memoria/decisoes.md (decisões já tomadas). Atualiza as notas no fim da tarefa.",
  );
} else if (existe(raiz, "docs")) {
  partes.push("Este projeto ainda não tem notas de memória em docs/memoria/. Sugere ao Diogo o comando /memoria para as criar.");
}

const branch = correr("git branch --show-current", raiz, { timeoutMs: 10_000 });
if (branch.ok && branch.saida) partes.push(`Branch atual: ${branch.saida}`);

const estado = correr("git status --short", raiz, { timeoutMs: 10_000 });
if (estado.ok && estado.saida) {
  const linhas = estado.saida.split("\n");
  partes.push(`Alterações por guardar (${linhas.length}):\n${linhas.slice(0, 20).join("\n")}`);
}

if (existe(raiz, "docs", "licoes.md")) {
  const licoes = readFileSync(path.join(raiz, "docs", "licoes.md"), "utf8").trim();
  if (licoes) partes.push(`Lições aprendidas (docs/licoes.md):\n${licoes.slice(-4000)}`);
}

if (partes.length) process.stdout.write(partes.join("\n\n") + "\n");
process.exit(0);

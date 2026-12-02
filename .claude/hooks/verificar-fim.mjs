// Stop: antes de o Claude dar o trabalho por terminado, corre lint, verificação de tipos e testes.
// Se algo falhar, o Claude recebe os erros e continua a trabalhar para os corrigir.
// Para desligar numa sessão: define a variável de ambiente AGENTES_SEM_VERIFICACAO=1.
import path from "node:path";
import { lerEntrada, raizProjeto, existe, correr, lerJson, cortar, bloquear } from "./lib.mjs";

const entrada = lerEntrada();
if (entrada.stop_hook_active || process.env.AGENTES_SEM_VERIFICACAO === "1") process.exit(0);

const raiz = raizProjeto(entrada);

// Só verifica se houver alterações a código (ignora documentação e configuração dos agentes).
const estado = correr("git status --porcelain", raiz, { timeoutMs: 15_000 });
if (!estado.ok) process.exit(0);
const alterados = estado.saida
  .split("\n")
  .map((l) => l.slice(3).trim())
  .filter(Boolean)
  .filter((f) => !/^(docs\/|\.claude\/|\.github\/)/.test(f) && !/\.(md|txt)$/i.test(f));
if (!alterados.length) process.exit(0);

const falhas = [];

const pacote = lerJson(path.join(raiz, "package.json"));
if (pacote && existe(raiz, "node_modules")) {
  const scripts = pacote.scripts || {};
  for (const nome of ["lint", "typecheck", "test"]) {
    if (!scripts[nome]) continue;
    const r = correr(`npm run ${nome} --silent`, raiz, { env: { CI: "true" } });
    if (!r.ok) falhas.push(`npm run ${nome} falhou:\n${cortar(r.saida, 2000)}`);
  }
}

if (existe(raiz, "pyproject.toml") || existe(raiz, "requirements.txt")) {
  if (correr("ruff --version", raiz, { timeoutMs: 10_000 }).ok) {
    const r = correr("ruff check .", raiz);
    if (!r.ok) falhas.push(`ruff check falhou:\n${cortar(r.saida, 2000)}`);
  }
  if (correr("pytest --version", raiz, { timeoutMs: 15_000 }).ok) {
    const r = correr("pytest -q", raiz);
    // Código 5 do pytest = nenhum teste encontrado; não conta como falha.
    if (!r.ok && !/no tests ran/i.test(r.saida)) falhas.push(`pytest falhou:\n${cortar(r.saida, 2000)}`);
  }
}

if (falhas.length) {
  bloquear(
    "As verificações finais falharam. Corrige os problemas antes de terminar " +
      "(se uma falha não tiver nada a ver com esta tarefa, explica isso ao Diogo):\n\n" +
      falhas.join("\n\n"),
  );
}
process.exit(0);

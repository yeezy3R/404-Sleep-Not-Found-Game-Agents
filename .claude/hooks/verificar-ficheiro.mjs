// PostToolUse (Edit|Write|MultiEdit): formata e verifica o ficheiro que acabou de ser alterado.
// Se encontrar erros, devolve-os ao Claude (exit 2) para ele corrigir logo.
import path from "node:path";
import { lerEntrada, raizProjeto, existe, correr, cortar, bloquear } from "./lib.mjs";

const entrada = lerEntrada();
const ficheiro = entrada?.tool_input?.file_path;
if (!ficheiro) process.exit(0);

const raiz = raizProjeto(entrada);
const relativo = path.relative(raiz, path.resolve(raiz, ficheiro));
if (relativo.startsWith("..") || /(^|[\\/])(node_modules|dist|build|\.next|\.git)([\\/]|$)/.test(relativo)) {
  process.exit(0);
}

const ext = path.extname(ficheiro).toLowerCase();
const alvo = JSON.stringify(ficheiro);
const problemas = [];

const jsTs = [".js", ".jsx", ".mjs", ".cjs", ".ts", ".tsx", ".mts", ".cts"];
const formatavel = [...jsTs, ".json", ".css", ".scss", ".html", ".vue", ".svelte", ".yml", ".yaml"];

if (formatavel.includes(ext) && existe(raiz, "node_modules", "prettier")) {
  correr(`npx --no-install prettier --write --log-level warn ${alvo}`, raiz, { timeoutMs: 30_000 });
}

if (jsTs.includes(ext) && existe(raiz, "node_modules", "eslint")) {
  const r = correr(`npx --no-install eslint --no-warn-ignored ${alvo}`, raiz, { timeoutMs: 60_000 });
  if (!r.ok) problemas.push(`ESLint encontrou problemas em ${relativo}:\n${r.saida}`);
}

if (ext === ".py") {
  if (correr("ruff --version", raiz, { timeoutMs: 10_000 }).ok) {
    correr(`ruff format ${alvo}`, raiz, { timeoutMs: 30_000 });
    const r = correr(`ruff check ${alvo}`, raiz, { timeoutMs: 30_000 });
    if (!r.ok) problemas.push(`Ruff encontrou problemas em ${relativo}:\n${r.saida}`);
  }
}

if (problemas.length) bloquear(cortar(problemas.join("\n\n")) + "\n\nCorrige estes problemas antes de continuar.");
process.exit(0);

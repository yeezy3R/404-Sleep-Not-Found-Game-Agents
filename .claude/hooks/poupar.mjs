// PreToolUse (Read, Glob): impede leituras que gastam muitos tokens sem ajudar - dependências,
// builds, lockfiles, ficheiros minificados e ficheiros enormes lidos de uma vez. Inclui as pastas
// geradas pelo Unity (Library, Temp, Obj, Logs) e pelo Godot (.godot).
import { statSync } from "node:fs";
import path from "node:path";
import { lerEntrada, raizProjeto, bloquear } from "./lib.mjs";

const entrada = lerEntrada();
const ferramenta = entrada.tool_name || "";
const dados = entrada.tool_input || {};

const PASTAS = /(^|[\\/])(node_modules|\.next|\.nuxt|\.expo|\.turbo|\.vercel|dist|build|out|coverage|\.git|__pycache__|\.venv|playwright-report|test-results|Library|Temp|Obj|Logs|UserSettings|\.godot)([\\/]|$)/;
const FICHEIROS = /(^|[\\/])(package-lock\.json|yarn\.lock|pnpm-lock\.yaml|bun\.lockb|poetry\.lock|Cargo\.lock|packages-lock\.json)$|\.(min\.js|min\.css|map)$/i;
const MAX_BYTES = 150_000;

if (ferramenta === "Read") {
  const ficheiro = String(dados.file_path || "");
  if (PASTAS.test(ficheiro) || FICHEIROS.test(ficheiro)) {
    bloquear(
      `Não leias ${ficheiro}: dependências, builds, lockfiles e ficheiros minificados gastam muitos tokens. ` +
        "Para a API de uma biblioteca usa o Context7; para versões vê o package.json. " +
        "Se precisares mesmo de uma parte, procura com Grep (com path e padrão concretos).",
    );
  }
  if (!dados.limit) {
    try {
      const alvo = path.resolve(raizProjeto(entrada), ficheiro);
      const { size } = statSync(alvo);
      if (size > MAX_BYTES) {
        bloquear(
          `${ficheiro} tem ${Math.round(size / 1000)} KB. Não o leias inteiro: procura primeiro com Grep ` +
            "e depois lê só a parte que interessa com offset e limit.",
        );
      }
    } catch {
      // ficheiro inexistente ou ilegível: deixa a ferramenta tratar disso
    }
  }
}

if (ferramenta === "Glob") {
  const padrao = `${dados.path || ""}/${dados.pattern || ""}`;
  if (/node_modules/.test(padrao)) {
    bloquear("Não procures dentro de node_modules: usa o Context7 para a documentação das bibliotecas.");
  }
}

process.exit(0);

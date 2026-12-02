// Copia a equipa de jogos para o repositório de um jogo (útil para usar na cloud, onde os
// plugins não são instalados). Uso: node scripts/copiar-equipa.mjs <pasta-do-jogo>
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const destino = process.argv[2] && path.resolve(process.argv[2]);
if (!destino || !existsSync(destino)) {
  console.error("Uso: node scripts/copiar-equipa.mjs <pasta-do-jogo>");
  process.exit(1);
}

const copiar = [
  [".claude/agents", ".claude/agents"],
  [".claude/skills", ".claude/skills"],
  [".claude/hooks", ".claude/hooks"],
  [".claude/settings.json", ".claude/settings.json"],
  [".mcp.json", ".mcp.json"],
  ["docs/licoes.md", "docs/licoes.md"],
  [".github/workflows/claude.yml", ".github/workflows/claude.yml"],
];
for (const [de, para] of copiar) {
  const alvo = path.join(destino, para);
  if (existsSync(alvo) && !de.startsWith(".claude/")) { console.log(`mantido (já existe): ${para}`); continue; }
  mkdirSync(path.dirname(alvo), { recursive: true });
  cpSync(path.join(raiz, de), alvo, { recursive: true });
  console.log(`copiado: ${para}`);
}
const claudeMd = path.join(destino, "CLAUDE.md");
if (!existsSync(claudeMd)) {
  cpSync(path.join(raiz, "CLAUDE.md"), claudeMd);
  console.log("copiado: CLAUDE.md");
} else {
  console.log("mantido: CLAUDE.md (usa /instalar-equipa para juntar as regras)");
}
mkdirSync(path.join(destino, "docs", "planos"), { recursive: true });
if (!existsSync(path.join(destino, "docs", "planos", ".gitkeep"))) writeFileSync(path.join(destino, "docs", "planos", ".gitkeep"), "");
console.log("Feito. Faz commit destes ficheiros no repositório do jogo.");

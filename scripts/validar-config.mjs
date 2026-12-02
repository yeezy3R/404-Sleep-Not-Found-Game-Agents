// Valida a configuração dos agentes: frontmatter dos agentes e skills, JSON e scripts dos hooks.
// Corre com: node scripts/validar-config.mjs
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const erros = [];
const erro = (f, m) => erros.push(`${path.relative(raiz, f)}: ${m}`);

function frontmatter(ficheiro) {
  const texto = readFileSync(ficheiro, "utf8").replace(/\r\n/g, "\n");
  const m = texto.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) return null;
  const campos = {};
  let chaveLista = null;
  for (const linha of m[1].split("\n")) {
    const item = linha.match(/^\s+-\s+(.+)$/);
    if (item && chaveLista) { campos[chaveLista].push(item[1].trim()); continue; }
    const kv = linha.match(/^([A-Za-z][\w-]*):\s*(.*)$/);
    if (kv) {
      chaveLista = kv[2] === "" ? kv[1] : null;
      campos[kv[1]] = kv[2] === "" ? [] : kv[2].trim();
    }
  }
  return { campos, corpo: m[2] };
}

const MODELOS = ["sonnet", "opus", "haiku", "fable", "inherit"];
const dirAgentes = path.join(raiz, ".claude", "agents");
const dirSkills = path.join(raiz, ".claude", "skills");
const skills = existsSync(dirSkills) ? readdirSync(dirSkills) : [];
const nomesAgentes = new Set();

for (const f of readdirSync(dirAgentes).filter((f) => f.endsWith(".md"))) {
  const ficheiro = path.join(dirAgentes, f);
  const fm = frontmatter(ficheiro);
  if (!fm) { erro(ficheiro, "falta o frontmatter (--- no início)"); continue; }
  const { campos, corpo } = fm;
  if (!campos.name) erro(ficheiro, "falta name");
  if (campos.name && campos.name !== f.replace(/\.md$/, "")) erro(ficheiro, `name "${campos.name}" diferente do nome do ficheiro`);
  if (!campos.description || campos.description.length < 30) erro(ficheiro, "description em falta ou curta demais");
  if (campos.model && !MODELOS.includes(campos.model) && !campos.model.startsWith("claude-")) erro(ficheiro, `model inválido: ${campos.model}`);
  if (campos.memory && !["user", "project", "local"].includes(campos.memory)) erro(ficheiro, `memory inválido: ${campos.memory}`);
  for (const s of Array.isArray(campos.skills) ? campos.skills : []) {
    if (!skills.includes(s)) erro(ficheiro, `skill "${s}" não existe em .claude/skills/`);
  }
  if (corpo.trim().length < 200) erro(ficheiro, "instruções curtas demais");
  nomesAgentes.add(campos.name);
}

for (const s of skills) {
  const ficheiro = path.join(dirSkills, s, "SKILL.md");
  if (!existsSync(ficheiro)) { erro(path.join(dirSkills, s), "falta SKILL.md"); continue; }
  const fm = frontmatter(ficheiro);
  if (!fm) { erro(ficheiro, "falta o frontmatter"); continue; }
  if (!fm.campos.description) erro(ficheiro, "falta description");
  if (fm.campos.name && fm.campos.name !== s) erro(ficheiro, `name "${fm.campos.name}" diferente da pasta`);
}

// Os agentes referidos no CLAUDE.md têm de existir.
const claudeMd = readFileSync(path.join(raiz, "CLAUDE.md"), "utf8");
for (const [, nome] of claudeMd.matchAll(/^\| `([a-z-]+)` \|/gm)) {
  if (!nomesAgentes.has(nome)) erro(path.join(raiz, "CLAUDE.md"), `agente "${nome}" na tabela mas sem ficheiro`);
}

// O modelo de CLAUDE.md distribuído pelo plugin tem de estar igual ao CLAUDE.md do repositório.
const modelo = path.join(raiz, ".claude", "skills", "instalar-equipa", "CLAUDE.template.md");
if (existsSync(modelo) && readFileSync(modelo, "utf8") !== claudeMd) {
  erro(modelo, "diferente do CLAUDE.md; copia-o de novo (cp CLAUDE.md .claude/skills/instalar-equipa/CLAUDE.template.md)");
}

// Os agentes listados no plugin têm de existir, e todos os agentes têm de estar no plugin.
const manifesto = path.join(raiz, ".claude-plugin", "plugin.json");
if (existsSync(manifesto)) {
  const plugin = JSON.parse(readFileSync(manifesto, "utf8"));
  const listados = new Set((plugin.agents || []).map((a) => path.basename(a, ".md")));
  for (const a of listados) if (!nomesAgentes.has(a)) erro(manifesto, `agente "${a}" não existe`);
  for (const a of nomesAgentes) if (!listados.has(a)) erro(manifesto, `agente "${a}" não está listado no plugin`);
}

for (const j of [".claude/settings.json", ".mcp.json", ".claude-plugin/plugin.json", ".claude-plugin/marketplace.json", "hooks/hooks.json"]) {
  const f = path.join(raiz, j);
  if (!existsSync(f)) continue;
  try { JSON.parse(readFileSync(f, "utf8")); } catch (e) { erro(f, `JSON inválido: ${e.message}`); }
}

const dirHooks = path.join(raiz, ".claude", "hooks");
for (const h of existsSync(dirHooks) ? readdirSync(dirHooks).filter((f) => f.endsWith(".mjs")) : []) {
  try { execFileSync(process.execPath, ["--check", path.join(dirHooks, h)], { stdio: "pipe" }); }
  catch (e) { erro(path.join(dirHooks, h), `erro de sintaxe: ${e.stderr}`); }
}

if (erros.length) {
  console.error(`Configuração inválida (${erros.length}):\n- ${erros.join("\n- ")}`);
  process.exit(1);
}
console.log(`Configuração válida: ${nomesAgentes.size} agentes, ${skills.length} skills.`);

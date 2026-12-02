// Relógio da game jam: lê docs/jam.md e diz em que bloco se está, quanto tempo de trabalho falta
// e qual é o bloco seguinte. Usado pelo hook contexto.mjs no início de cada sessão e pelo /jam.
// Também corre sozinho: node .claude/hooks/jam.mjs [pasta-do-projeto]
import { readFileSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// "2026-12-03 09:00" ou "2026-12-03T09:00" -> Date na hora local do PC.
function lerData(texto) {
  const m = String(texto).trim().match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{1,2}):(\d{2})$/);
  if (!m) return null;
  const [, a, mes, d, h, min] = m.map(Number);
  return new Date(a, mes - 1, d, h, min);
}

// Linhas da tabela "| início | fim | o quê | feito quando |" com datas válidas.
export function lerBlocos(texto) {
  const blocos = [];
  for (const linha of texto.split("\n")) {
    const celulas = linha.split("|").slice(1, -1).map((c) => c.trim());
    if (celulas.length < 3) continue;
    const inicio = lerData(celulas[0]);
    const fim = lerData(celulas[1]);
    if (!inicio || !fim || fim <= inicio) continue;
    blocos.push({ inicio, fim, oque: celulas[2], feito: celulas[3] || "" });
  }
  return blocos.sort((x, y) => x.inicio - y.inicio);
}

function horas(ms) {
  const totalMin = Math.max(0, Math.round(ms / 60_000));
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  return h ? `${h} h ${String(m).padStart(2, "0")} min` : `${m} min`;
}

function quando(data) {
  const dia = data.toLocaleDateString("pt-PT", { weekday: "short", day: "numeric", month: "numeric" });
  const hora = data.toLocaleTimeString("pt-PT", { hour: "2-digit", minute: "2-digit" });
  return `${dia} ${hora}`;
}

// Devolve o texto do relógio, ou null se não houver jam (ou se já acabou há mais de um dia).
export function relogioJam(raiz, agora = new Date()) {
  const ficheiro = path.join(raiz, "docs", "jam.md");
  if (!existsSync(ficheiro)) return null;
  const blocos = lerBlocos(readFileSync(ficheiro, "utf8"));
  if (!blocos.length) return "Há um docs/jam.md mas sem blocos válidos (datas como 2026-12-03 09:00). Corrige-o com /jam.";

  const fimJam = blocos[blocos.length - 1].fim;
  if (agora > fimJam) {
    if (agora - fimJam > 24 * 3600_000) return null;
    return "A game jam já terminou. Bom trabalho! Regista o que correu mal em docs/licoes.md.";
  }

  // Só conta o tempo dentro dos blocos (as noites e as pausas não são tempo de trabalho).
  const falta = blocos.reduce((s, b) => s + Math.max(0, b.fim - Math.max(b.inicio, agora)), 0);
  const total = blocos.reduce((s, b) => s + (b.fim - b.inicio), 0);
  const atual = blocos.find((b) => b.inicio <= agora && agora < b.fim);
  const seguinte = blocos.find((b) => b.inicio > agora);
  const feito = Math.round(((total - falta) / total) * 100);

  const linhas = [`Game jam: faltam ${horas(falta)} de trabalho (${feito}% do tempo já passou).`];
  if (atual) {
    linhas.push(`Bloco atual (até ${quando(atual.fim)}, faltam ${horas(atual.fim - agora)}): ${atual.oque}` +
      (atual.feito ? ` | feito quando: ${atual.feito}` : ""));
  } else if (agora < blocos[0].inicio) {
    linhas.push(`A jam ainda não começou: arranca ${quando(blocos[0].inicio)}.`);
  } else {
    linhas.push("Agora é uma pausa entre blocos.");
  }
  if (seguinte) linhas.push(`A seguir (${quando(seguinte.inicio)}): ${seguinte.oque}`);
  linhas.push("Se o bloco atual estiver atrasado, sugere ao Diogo o que cortar (/jam cortar) em vez de acrescentar.");
  return linhas.join("\n");
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const raiz = process.argv[2] || process.env.CLAUDE_PROJECT_DIR || process.cwd();
  console.log(relogioJam(raiz) || "Não há game jam a decorrer (falta docs/jam.md). Cria-o com /jam iniciar.");
}

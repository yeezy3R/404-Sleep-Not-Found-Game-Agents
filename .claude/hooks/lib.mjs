// Funções partilhadas pelos hooks. Só usa módulos nativos do Node (funciona em Windows, macOS e Linux).
import { readFileSync, existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import path from "node:path";

export function lerEntrada() {
  try {
    const texto = readFileSync(0, "utf8");
    return texto.trim() ? JSON.parse(texto) : {};
  } catch {
    return {};
  }
}

export function raizProjeto(entrada = {}) {
  return process.env.CLAUDE_PROJECT_DIR || entrada.cwd || process.cwd();
}

export function existe(raiz, ...partes) {
  return existsSync(path.join(raiz, ...partes));
}

// Corre um comando e devolve { ok, saida }. shell: true para funcionar com .cmd no Windows.
export function correr(comando, raiz, { timeoutMs = 300_000, env = {} } = {}) {
  const r = spawnSync(comando, {
    cwd: raiz,
    shell: true,
    encoding: "utf8",
    timeout: timeoutMs,
    env: { ...process.env, ...env },
  });
  const saida = `${r.stdout || ""}${r.stderr || ""}`.trim();
  return { ok: r.status === 0 && !r.error, saida };
}

export function lerJson(ficheiro) {
  try {
    return JSON.parse(readFileSync(ficheiro, "utf8"));
  } catch {
    return null;
  }
}

export function cortar(texto, max = 3000) {
  return texto.length > max ? `...\n${texto.slice(-max)}` : texto;
}

// Bloqueia a ação: o texto vai para o Claude como motivo.
export function bloquear(motivo) {
  process.stderr.write(motivo + "\n");
  process.exit(2);
}

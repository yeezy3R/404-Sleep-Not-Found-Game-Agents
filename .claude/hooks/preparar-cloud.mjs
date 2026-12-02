// SessionStart: nas sessões na cloud (telemóvel, tablet, claude.ai/code), instala as dependências
// da app para os testes e o lint funcionarem. No PC não faz nada.
import { lerEntrada, raizProjeto, existe, correr, cortar } from "./lib.mjs";

if (process.env.CLAUDE_CODE_REMOTE !== "true") process.exit(0);

const raiz = raizProjeto(lerEntrada());
const mensagens = [];

if (existe(raiz, "package.json") && !existe(raiz, "node_modules")) {
  const comando = existe(raiz, "package-lock.json") ? "npm ci --no-audit --no-fund" : "npm install --no-audit --no-fund";
  const r = correr(comando, raiz, { timeoutMs: 480_000 });
  mensagens.push(r.ok ? "Dependências instaladas (sessão na cloud)." : `Falhou a instalação das dependências:\n${cortar(r.saida, 1500)}`);

  const temPlaywright = ["playwright.config.ts", "playwright.config.js", "playwright.config.mjs"].some((f) => existe(raiz, f));
  if (r.ok && temPlaywright) {
    const p = correr("npx playwright install chromium", raiz, { timeoutMs: 300_000 });
    if (!p.ok) mensagens.push("Não consegui instalar o Chromium do Playwright: os testes de ponta a ponta podem falhar nesta sessão.");
  }
}

if ((existe(raiz, "requirements.txt") || existe(raiz, "pyproject.toml")) && correr("python3 --version", raiz).ok) {
  const cmd = existe(raiz, "requirements.txt") ? "pip install -q -r requirements.txt" : "pip install -q -e .";
  const r = correr(cmd, raiz, { timeoutMs: 480_000 });
  if (!r.ok) mensagens.push(`Falhou a instalação das dependências Python:\n${cortar(r.saida, 1500)}`);
}

if (mensagens.length) process.stdout.write(mensagens.join("\n") + "\n");
process.exit(0);

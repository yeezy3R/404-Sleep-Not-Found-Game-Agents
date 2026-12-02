// PreToolUse (Bash): bloqueia comandos perigosos e pede confirmação nos arriscados.
import { lerEntrada, bloquear } from "./lib.mjs";

const entrada = lerEntrada();
const comando = String(entrada?.tool_input?.command || "");
if (!comando) process.exit(0);

const bloqueados = [
  [/\brm\s+-[a-zA-Z]*(rf|fr)[a-zA-Z]*\s+(\/|~|\$HOME|\*|\.|[A-Za-z]:\\?)(\s|$)/,
    "Apagar a raiz, a pasta pessoal ou o projeto inteiro não é permitido."],
  [/\bgit\s+push\b[^\n]*(\s--force(?!-with-lease)\b|\s-f\b)/,
    "git push --force não é permitido. Usa --force-with-lease num branch teu, nunca no main."],
  [/\bgit\s+push\b[^\n]*\s(origin\s+)?(HEAD:)?(main|master)(?![\w\-/.])/,
    "Não se faz push direto para main/master. Trabalha num branch e abre um pull request."],
  [/--no-verify\b/,
    "Não saltes as verificações (--no-verify). Corrige o problema que elas apontam."],
  [/\b(curl|wget|iwr|Invoke-WebRequest)\b[^\n|]*\|\s*(sh|bash|zsh|iex|Invoke-Expression|powershell|pwsh)\b/,
    "Não corras scripts descarregados da internet diretamente. Descarrega, lê e só depois decide."],
  [/(Co-Authored-By:\s*Claude|Generated with \[?Claude Code)/i,
    "Regra do projeto: commits e PRs não levam o Claude como autor ou coautor. Remove essa linha."],
  [/\b(cat|type|more|less|head|tail|Get-Content|gc)\s+[^|;&\n]*\.env(\.(local|production|development|prod|dev))?(\s|$|["'])/,
    "Não leias ficheiros .env: têm segredos. Usa o .env.example para saber os nomes das variáveis."],
];

const pedirConfirmacao = [
  [/\bgit\s+reset\s+--hard\b/, "git reset --hard apaga alterações por guardar."],
  [/\bgit\s+clean\s+-[a-zA-Z]*f/, "git clean apaga ficheiros que não estão no Git."],
  [/\bgit\s+(checkout|restore)\s+(--\s+)?\.(\s|$)/, "Isto descarta todas as alterações por guardar."],
  [/\bgit\s+branch\s+-D\b/, "Apagar um branch à força pode perder trabalho."],
  [/\b(DROP\s+(DATABASE|TABLE|SCHEMA)|TRUNCATE\s+TABLE)\b/i, "Isto apaga dados da base de dados."],
  [/\bprisma\s+(migrate\s+reset|db\s+push\s+[^\n]*--force-reset)\b/, "Isto apaga e recria a base de dados."],
  [/\bprisma\s+migrate\s+deploy\b/, "Isto aplica migrações; confirma que não é a base de dados de produção."],
  [/\bnpm\s+publish\b/, "Isto publica um pacote no npm."],
  [/\b(vercel|netlify|fly|railway)\b[^\n]*\b(deploy|--prod)\b/, "Isto faz deploy da app."],
  [/\bbutler\s+push\b/, "Isto publica o jogo no itch.io."],
  [/\b(Unity|Unity\.exe)\b[^\n]*-batchmode[^\n]*-(buildTarget|executeMethod|buildWindows64Player|buildLinux64Player|buildOSXUniversalPlayer)\b/, "Isto faz um build do Unity (demora vários minutos e escreve na pasta de builds)."],
];

for (const [padrao, motivo] of bloqueados) {
  if (padrao.test(comando)) bloquear(`Bloqueado pelo hook de proteção: ${motivo}`);
}

for (const [padrao, motivo] of pedirConfirmacao) {
  if (padrao.test(comando)) {
    process.stdout.write(JSON.stringify({
      hookSpecificOutput: {
        hookEventName: "PreToolUse",
        permissionDecision: "ask",
        permissionDecisionReason: `Confirmação necessária: ${motivo}`,
      },
    }));
    process.exit(0);
  }
}

process.exit(0);

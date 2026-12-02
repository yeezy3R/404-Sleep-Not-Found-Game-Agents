# Estrutura

| Pasta ou ficheiro | O que tem |
| --- | --- |
| `CLAUDE.md` | regras gerais (curto: lido em todas as chamadas) |
| `.claude/agents/` | os 12 agentes |
| `.claude/skills/` | comandos (`novo-jogo`, `feature`, `jam`, `playtest`, `rever`, `build`, `pitch`, `memoria`, `instalar-equipa`), conhecimento (`convencoes-jogo`) e poupança de tokens (`caveman`, `ponytail`, de terceiros, com LICENSE) |
| `.claude/skills/convencoes-jogo/templates/` | scripts Unity prontos |
| `.claude/hooks/` | `contexto` (início de sessão), `jam` (relógio), `proteger`, `poupar`, `verificar-ficheiro`, `verificar-fim`, `preparar-cloud` |
| `.claude/settings.json` | permissões (incluindo MCP for Unity) e hooks |
| `.claude-plugin/` | manifesto do plugin e do marketplace |
| `hooks/hooks.json` | hooks quando instalado como plugin |
| `scripts/` | `validar-config`, `testar-hooks`, `copiar-equipa` |
| `docs/` | `unity-mcp.md`, `licoes.md`, `memoria/`, `planos/` |

## Como se faz
- Agente novo: ficheiro em `.claude/agents/`, acrescentar ao `plugin.json` e ao README; correr `node scripts/validar-config.mjs`.
- Mudar o `CLAUDE.md`: copiar também para `.claude/skills/instalar-equipa/CLAUDE.template.md`.
- Template novo: em `templates/`, na tabela do `convencoes-jogo/SKILL.md`.

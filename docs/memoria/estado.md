# Estado de 404-Sleep-Not-Found-Game-Agents

Atualizado: 2026-12-02

## O que é
Equipa de 12 agentes do Claude Code para criar jogos (sobretudo em game jams), da equipa
404 Sleep Not Found. Distribuída como plugin `equipa-jogos` (marketplace `yeezy3r-jogos`).

## Em que ponto está
- 12 agentes: produtor, game-designer, level-designer, narrativa, gamedev, game-feel, artista,
  som, playtester, revisor, publicador, pesquisador.
- Comandos: `/novo-jogo`, `/feature`, `/jam`, `/playtest`, `/rever`, `/build`, `/pitch`,
  `/memoria`, `/instalar-equipa`.
- 14 templates Unity em `convencoes-jogo/templates/` (compilados contra stubs, por testar no editor).
- Hooks: relógio da jam, proteção (pede confirmação para builds e butler), poupança de tokens.
- MCP: Context7, Playwright e, opcional, MCP for Unity (`docs/unity-mcp.md`).

## Em curso
- Primeira utilização na Óbidos Game Jam (3 a 5 de dezembro de 2026).

## Próximos passos
1. Testar os templates num projeto Unity real e corrigir o que falhar.
2. Depois da jam: registar lições em `docs/licoes.md`.

Ver também: [[estrutura]] · [[decisoes]] · [[licoes]]

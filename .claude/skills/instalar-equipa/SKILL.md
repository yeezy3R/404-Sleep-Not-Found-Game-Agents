---
name: instalar-equipa
description: Prepara a pasta de um jogo para trabalhar com a equipa de jogos instalada como plugin - cria o CLAUDE.md com as regras, as lições, a pasta dos planos e o .gitignore do Unity.
disable-model-invocation: true
---

# /instalar-equipa

Usa este comando uma vez, na pasta de um jogo onde a equipa foi instalada como plugin.

1. Lê o ficheiro `CLAUDE.template.md` que está na mesma pasta que este `SKILL.md`.
2. Se o projeto **não** tiver `CLAUDE.md`, cria-o com o conteúdo do modelo (troca o título pelo
   nome da pasta do jogo). Se já tiver, acrescenta ao fim as secções do modelo que faltam, sem
   apagar nada, e mostra ao Diogo o que acrescentaste.
3. Cria `docs/planos/.gitkeep`, `docs/licoes.md` (com o cabeçalho de lições) e
   `docs/creditos.md` (com o cabeçalho `| Recurso | Autor | Licença | Link | IA? |`) se não existirem.
4. Se a pasta for um projeto Unity (`ProjectSettings/`) ou estiver vazia, garante o `.gitignore`
   do Unity de `convencoes-jogo`; acrescenta também `.env`, `.env.*`, `!.env.example`,
   `node_modules/` e `.obsidian/`.
5. Se não for um repositório Git, corre `git init` e faz um primeiro commit.
6. Se ainda não houver jogo, sugere `/novo-jogo <tema>`; se houver, preenche a secção "Motor e
   comandos do jogo" com o motor e a versão reais (`ProjectSettings/ProjectVersion.txt` no Unity).
7. Cria as notas de memória em `docs/memoria/` seguindo o comando `/memoria`.
8. Sugere ligar o MCP for Unity (guia `docs/unity-mcp.md` no repositório da equipa) e, se houver
   uma jam, `/jam iniciar`.
9. Faz commit num branch novo (`setup/equipa-jogos`) e pergunta ao Diogo se quer o pull request.

Nota: como plugin, os agentes chamam-se com o prefixo `equipa-jogos:` (por exemplo
`equipa-jogos:gamedev`) e os comandos são `/equipa-jogos:novo-jogo`, `/equipa-jogos:jam`, etc.

---
name: novo-jogo
description: Começa um jogo novo a partir de um tema - o game designer propõe 3 conceitos, o Diogo escolhe, o produtor planeia para agentes e colegas, o projeto é criado e a mecânica central fica a funcionar com formas simples. Tem modo game jam com horário e equipa.
argument-hint: <tema> [tempo, por exemplo "3 dias"] [motor] [equipa]
disable-model-invocation: true
---

# /novo-jogo

Tema e detalhes: **$ARGUMENTS**

És o coordenador. Não escreves o jogo tu mesmo: distribuis o trabalho pelos subagentes, juntas
os resultados e decides o passo seguinte. Responde na língua do pedido.

## 1. Perceber o jogo

Se existir `docs/jam.md`, lê-o primeiro: horário, regras e equipa podem já lá estar.
Se faltar alguma coisa, pergunta ao Diogo (no máximo 3 perguntas, numa só mensagem):
- Quanto tempo há? (horas, dias, horário da jam)
- Que motor? (Unity 2D por defeito, Godot ou web) A jam deixa usar IA?
- Sozinho ou em equipa? Se em equipa: nomes e o que cada um faz.

## 2. Desenhar

1. Chama o `game-designer` com o tema, o tempo, o motor, a equipa e as regras. Se o tema for
   cultural ou histórico, chama em paralelo o `pesquisador` e o `narrativa` para os factos.
2. Mostra ao Diogo os 3 conceitos e a recomendação, em poucas linhas, e **pede-lhe que escolha**.
3. Volta a chamar o `game-designer` para fechar o MVP, as regras e os números do escolhido.

## 3. Horário e plano

1. Se for uma jam e ainda não houver `docs/jam.md`, cria-o como no `/jam iniciar`.
2. Chama o `produtor` com o documento de design e o `docs/jam.md`. Ele grava o plano em
   `docs/planos/` com as tarefas para agentes e colegas e confirma que cabe no tempo.
3. Se houver colegas, preenche a tabela **Equipa** do `docs/jam.md` (como no `/jam equipa`) e
   escreve uma mensagem curta por pessoa, pronta a enviar, com as tarefas e os ficheiros a entregar.

## 4. Criar o projeto

Num branch novo (`git switch -c setup/<nome-do-jogo>`):
- **Unity:** o Diogo cria o projeto no Unity Hub (modelo 2D, nesta pasta) e avisa quando
  estiver. Acrescentas o `.gitignore` do Unity (ver `convencoes-jogo`), as pastas
  `Assets/Scripts`, `Assets/Scenes`, `Assets/Prefabs`, `Assets/Art`, `Assets/Audio` e as cenas
  `Menu`, `Jogo` e `Fim` (com o MCP for Unity; sem ele, dizes ao Diogo como as criar).
  Se o MCP não estiver ligado, lembra o guia `docs/unity-mcp.md`.
- **Godot:** o mesmo, com `project.godot` e cenas `menu.tscn`, `jogo.tscn` e `fim.tscn`.
- **Web:** cria o projeto (por exemplo `npm create vite@latest` com Phaser, após aprovação) com
  os scripts `dev` e `build` a funcionar.
- Cria `docs/creditos.md` com o cabeçalho `| Recurso | Autor | Licença | Link | IA? |`.

## 5. Primeira ronda (em paralelo, cada um na sua worktree)

- `gamedev`: a mecânica do MVP **com formas simples**, a partir dos templates (`Controls`,
  `GameManager`, `SceneLoader` e o jogador que servir), com início, fim e voltar a jogar.
- `artista`: guia de estilo e lista de recursos.
- `som`: lista de sons.
- `level-designer`: o 1.º nível ou arena em ASCII (se o jogo tiver níveis).
Junta os branches como no `/feature` (commit antes, `git merge --no-ff`, apagar worktrees).

## 6. Testar e rever

Chama o `playtester` e depois o `revisor`. Correções voltam ao agente indicado; máximo de 2 rondas.

## 7. Lembrar

Atualiza `docs/memoria/` (seguindo `/memoria`): o que é o jogo, motor, cenas e scripts
principais, estilo. Atualiza a secção **Motor e comandos do jogo** do `CLAUDE.md` com o motor e a
versão reais, sem acrescentar secções.

## 8. Entregar

Faz commit (sem coautoria do Claude) e resume ao Diogo em poucas linhas:
- conceito escolhido e onde estão o design e o plano
- o que já funciona e o que ele tem de fazer no editor (se houver)
- tempo que falta e próximo bloco
- próximo passo: `/feature <mecânica ou ecrã seguinte>`; `/jam` para o relógio

---
name: feature
description: Corre a equipa para acrescentar algo ao jogo (mecânica, inimigo, nível, ecrã, efeito) - desenhar se mudar as regras, planear, construir em paralelo, testar, rever e repetir até o revisor aprovar, sempre dentro do tempo da jam.
argument-hint: <o que acrescentar ou mudar>
disable-model-invocation: true
---

# /feature

Pedido do Diogo: **$ARGUMENTS**

És o coordenador. Não escreves o jogo tu mesmo: distribuis o trabalho pelos subagentes, juntas
os resultados e decides o passo seguinte. Responde na língua do pedido.

## 0. Preparar

1. Lê o `CLAUDE.md`, o `docs/licoes.md`, as notas em `docs/memoria/` e o documento de design.
   Ao chamar cada subagente, passa-lhe só as linhas que interessam à tarefa.
2. Numa jam, vê o relógio (`node .claude/hooks/jam.mjs`, ou lê o `docs/jam.md` e a hora com `date`). Se o pedido não couber no tempo que
   falta, diz isso logo e propõe a versão mais pequena antes de começar.
3. Se estiveres no `main`, cria um branch: `git switch -c feature/<nome-curto>`.
4. Se ainda não houver jogo (sem `ProjectSettings/`, `project.godot` nem `package.json`), sugere
   `/novo-jogo` e para.

## Só os agentes necessários

Cada subagente começa do zero e gasta tokens. Pedido pequeno (um script, um valor, um efeito)?
Salta o `produtor`: chama o especialista e depois o `revisor`. Mudanças só de números ou de
sensação vão para o `game-feel`; só de níveis, para o `level-designer`.

## 1. Desenhar (só se mudar o que o jogador faz)

Mecânica nova, regra nova ou inimigo com comportamento novo: chama o `game-designer` para
atualizar o documento de design (regras, números de partida, o que fica fora).

## 2. Planear

Chama o `produtor` com o pedido e o design. Ele grava o plano em `docs/planos/`. Se tiver
"Dúvidas para o Diogo" que mudam o resultado, pergunta antes de continuar.

## 3. Construir

Percorre as tarefas pela ordem das dependências. Em cada chamada, passa a tarefa exata, o
critério de feito e o que os agentes anteriores fizeram.

**Em paralelo (worktrees):** tarefas que não dependem umas das outras e não mexem na mesma cena
ou prefab correm na mesma mensagem, cada uma com isolamento em worktree:
1. Antes, faz commit do que já existe no branch.
2. Cada agente termina com um commit e diz o nome do seu branch.
3. Junta cada branch: `git merge --no-ff <branch>`. Conflitos em `.unity` ou `.prefab`: não os
   resolvas à mão; fica com uma versão e pede ao agente da outra para refazer a sua parte.
4. Depois, apaga as worktrees: `git worktree remove <caminho>` e `git branch -d <branch>`.

Tarefas de colegas reais: lembra o Diogo de quem tem de entregar o quê e até quando.

## 4. Testar

Chama o `playtester`. Bloqueantes e frustrações voltam ao agente indicado.

## 5. Rever

Chama o `revisor`. Correções voltam ao agente indicado; volta a chamar o revisor.
**Máximo de 3 rondas** (numa jam, 2). Se não ficar aprovado, para e explica ao Diogo o que falta.

## 6. Aprender e lembrar

Linhas `LIÇÃO:` vão para `docs/licoes.md` (data e lição numa frase), sem repetir. Junta as
secções "Para a memória" e atualiza `docs/memoria/` seguindo `/memoria`: curto, só o que mudou.

## 7. Entregar

1. Faz commit com uma mensagem clara (sem coautoria do Claude).
2. Resume ao Diogo em poucas linhas: o que foi feito, veredicto do playtester e do revisor, o
   que ele tem de fazer no editor (se houver), tempo que falta na jam.
3. Pergunta se quer que faças push e abras o pull request.

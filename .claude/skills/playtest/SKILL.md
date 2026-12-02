---
name: playtest
description: Testa o jogo como um jogador - o playtester procura bugs e frustrações, e prepara uma checklist de 2 minutos e perguntas para pessoas reais; depois as respostas viram tarefas para os agentes.
argument-hint: "[o que testar, opcional] | resultados <notas do teste com pessoas>"
disable-model-invocation: true
---

# /playtest

Pedido: **$ARGUMENTS**

## Testar o jogo

1. Chama o `playtester` com o que mudou desde o último teste (`git log --oneline -10`) e o
   pedido (se houver).
2. Mostra ao Diogo o veredicto, os bloqueantes e as 3 mudanças mais importantes.
3. Mostra a checklist e as perguntas de `docs/playtest.md`, para ele testar com alguém da sala.
4. Pergunta se quer corrigir já (com `/feature`) ou continuar.

## `resultados <notas>`

Quando o Diogo trouxer as notas de um teste com pessoas:
1. Junta-as em `docs/playtest.md` com a data.
2. Agrupa por tema (não percebem o objetivo, morrem sempre no mesmo sítio, controlos...).
3. Para cada tema, a correção mais pequena e o agente indicado (`game-designer`,
   `level-designer`, `game-feel`, `narrativa`, `gamedev`).
4. Ordena pelo que mais melhora o jogo por hora de trabalho e, numa jam, encaixa no tempo que
   falta (`node .claude/hooks/jam.mjs`, ou o `docs/jam.md` e `date`). O Diogo escolhe o que fazer.

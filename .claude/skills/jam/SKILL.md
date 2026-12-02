---
name: jam
description: Relógio e treinador da game jam - cria o horário em docs/jam.md, diz em que bloco se está e quanto tempo falta, compara com o progresso real, sugere o que cortar e divide as tarefas pelos colegas da equipa.
argument-hint: "[iniciar <horário> | estado | cortar | equipa <pessoas e papéis>]"
disable-model-invocation: true
---

# /jam

Pedido: **$ARGUMENTS** (vazio = `estado`)

Responde curto: numa jam o Diogo não tem tempo para ler. Responde na língua do pedido.

## O ficheiro `docs/jam.md`

É a fonte de verdade do horário e da equipa. O hook do início de cada sessão lê-o e mostra o
relógio. Formato (as datas têm de ser `AAAA-MM-DD HH:MM`, na hora local):

```markdown
# Game jam: <nome>

Tema: <tema> · Regras: <IA permitida?, motor, entrega>

## Horário
| início | fim | o quê | feito quando |
| --- | --- | --- | --- |
| 2026-12-03 09:30 | 2026-12-03 13:00 | Ideia e conceito | conceito escolhido e MVP fechado |

## Equipa
| pessoa | papel | a fazer agora | depois |
| --- | --- | --- | --- |
| Diogo | programação | ... | ... |

## Cortado
- <o que saiu do jogo e quando>
```

## `iniciar <horário>`

1. Se o horário não vier no pedido, pergunta numa só mensagem: dias e horas de trabalho
   (sem noites nem refeições), hora da entrega, tema (se já houver) e regras.
2. Divide o tempo em blocos com um "feito quando" verificável, seguindo `convencoes-jogo`:
   - o 1.º bloco fecha a ideia e o MVP e já começa a mecânica com formas simples;
   - até ~60% do tempo: jogável do início ao fim (com formas simples);
   - até ~85%: arte, som, juice e **build feito**;
   - o resto: só polir, testar o build noutro PC e treinar o pitch. Nada de funcionalidades novas.
   Se a organização impuser um programa por dias, segue-o.
3. Grava `docs/jam.md` e mostra o horário. Se ainda não houver jogo, sugere `/novo-jogo`.

## `estado` (por defeito)

1. Corre o relógio: `node .claude/hooks/jam.mjs` (como plugin, o `jam.mjs` está na pasta
   `.claude/hooks/` do plugin). Se não conseguires, lê `docs/jam.md` e a hora com `date`.
2. Vê o progresso real: `docs/memoria/estado.md`, `git log --oneline -10` e o plano de design
   em `docs/planos/`.
3. Responde em 4 linhas no máximo:
   - bloco atual e tempo que falta (no bloco e no total)
   - **adiantado, a tempo ou atrasado**, comparando o "feito quando" dos blocos passados com o
     que existe de facto
   - a única coisa mais importante a fazer agora
   - se estiver atrasado: o corte que recomendas (ver `cortar`)

## `cortar`

Lista o que ainda falta do MVP e de "Se sobrar tempo" e propõe cortes, do menos ao mais
doloroso. Regras:
- Nunca cortar: ecrã de início, condição de vitória ou derrota, voltar a jogar, build a correr.
- Primeiro sai tudo de "Se sobrar tempo", depois níveis extra, depois variedade de inimigos ou
  itens, depois animações (sprite parado chega).
- Cada corte numa linha: o quê, quanto tempo poupa, o que o jogador perde.
O Diogo decide. Os cortes aceites vão para a secção **Cortado** do `docs/jam.md` e saem do
documento de design.

## `equipa <pessoas e papéis>`

Para colegas reais (não agentes). Exemplo: `/jam equipa Diogo programação, Ana arte, Rui som e níveis`.
1. Lê o documento de design e o horário.
2. Dá a cada pessoa tarefas do seu papel, pequenas (1 a 2 horas) e com "feito quando", na
   ordem em que o jogo precisa delas. Quem não programa nunca fica à espera de código: arte com
   o tamanho e a paleta do guia de estilo do `artista`, sons com nomes de ficheiro combinados,
   níveis desenhados em papel ou no editor com blocos.
3. Combina **pontos de encontro**: quando é que cada recurso tem de estar pronto para entrar no
   jogo (por exemplo "sprites do jogador até às 16:00 de quinta").
4. Grava a tabela **Equipa** em `docs/jam.md` e escreve uma mensagem curta por pessoa, pronta a
   enviar no telemóvel, com as tarefas dela e os nomes e tamanhos dos ficheiros a entregar.
5. Sem programador além do Diogo, o código fica todo com ele e com o `gamedev`.

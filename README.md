# 404 Sleep Not Found - Game Agents

Equipa de agentes de IA para criar jogos com o [Claude Code](https://code.claude.com/docs), feita
para game jams: do tema à apresentação final, em poucos dias. Respondem em português ou inglês,
conforme a língua em que escreves. Unity 2D (C#) por defeito; também Godot e jogos web.

## Começar

1. Instala o Claude Code, o [Node.js](https://nodejs.org) 22 ou mais recente (para os hooks) e o Unity.
2. Cria o projeto do jogo no Unity Hub (modelo 2D) e abre um terminal nessa pasta.
3. Corre `claude` e instala a equipa:

```
/plugin marketplace add yeezy3R/404-Sleep-Not-Found-Game-Agents
/plugin install equipa-jogos@yeezy3r-jogos
/equipa-jogos:instalar-equipa
```

4. Opcional, mas recomendado: liga o Unity aos agentes com o [MCP for Unity](docs/unity-mcp.md).
5. Começa: `/equipa-jogos:novo-jogo <tema>, 3 dias, Unity, equipa: Diogo programação, Ana arte`.

Como plugin, os comandos têm o prefixo `equipa-jogos:` (por exemplo `/equipa-jogos:jam`).
Para atualizar: `/plugin marketplace update yeezy3r-jogos`.

## Comandos

| Comando | O que faz |
| --- | --- |
| `/novo-jogo <tema> [tempo] [motor] [equipa]` | 3 conceitos a partir do tema, tu escolhes, plano para agentes e colegas, projeto criado e mecânica central a funcionar |
| `/feature <o quê>` | Acrescenta uma mecânica, inimigo, nível, ecrã ou efeito: desenha, planeia, constrói em paralelo, testa e revê |
| `/jam [iniciar\|estado\|cortar\|equipa]` | Relógio da jam (`docs/jam.md`): tempo que falta, se estás atrasado, o que cortar e tarefas para cada colega |
| `/playtest [resultados <notas>]` | Testa o jogo e prepara um teste de 2 minutos com pessoas; transforma as respostas em tarefas |
| `/rever` | Revisor e playtester em paralelo, com veredicto |
| `/build [windows\|webgl\|web] [publicar]` | Build, teste do build e página do itch.io; publica com o butler só com a tua aprovação |
| `/pitch [duração]` | Apresentação final: texto, ordem da demo, perguntas do júri e checklist |
| `/memoria [nota]` | Notas do projeto em `docs/memoria/` (Obsidian) para gastar menos tokens |
| `/caveman` · `/ponytail [lite\|full\|ultra]` | Modos de poupança de tokens (já ligados pelo `CLAUDE.md`; "normal mode" desliga) |
| `/instalar-equipa` | Prepara a pasta do jogo (CLAUDE.md, lições, créditos, `.gitignore` do Unity) |

Também podes pedir um agente diretamente: "usa o level-designer para desenhar o nível 2".

## A equipa

| Agente | Função | Modelo |
| --- | --- | --- |
| `produtor` | Divide o trabalho em tarefas para agentes e colegas, encaixa no horário e decide cortes | opus |
| `game-designer` | Conceitos a partir do tema, regras, números de partida, controlos e MVP | opus |
| `level-designer` | Níveis, ondas e curva de dificuldade (em ASCII ou montados no Unity) | sonnet |
| `narrativa` | História, nome do jogo, textos curtos e factos reais do tema | sonnet |
| `gamedev` | Programa o jogo a partir dos templates; com MCP compila, monta a cena e testa em Play | sonnet |
| `game-feel` | Afina os controlos e acrescenta juice (partículas, tremor, pausa no impacto) | sonnet |
| `artista` | Guia de estilo, lista de sprites, recursos grátis, prompts e briefs para artistas | haiku |
| `som` | Lista de sons e música, com ferramentas grátis (jsfxr, BeepBox...) | haiku |
| `playtester` | Joga e procura bugs e frustrações; prepara testes com pessoas reais | sonnet |
| `revisor` | Revê o código e a configuração do Unity, aprova ou pede correções | opus |
| `publicador` | Builds, teste do build e itch.io (nunca publica sem aprovação) | sonnet |
| `pesquisador` | Factos do tema, documentação do motor, inspiração e recursos grátis | sonnet |

## Numa game jam

1. **Antes:** `/jam iniciar <horário>` (só as horas de trabalho, sem noites).
2. **Tema revelado:** `/novo-jogo <tema>` → escolhes um dos 3 conceitos → a equipa arranca.
3. **Durante:** `/feature ...` para cada coisa nova; `/jam` para ver o tempo; `/jam cortar`
   quando estiveres atrasado; `/playtest` depois de cada mecânica.
4. **Antes do último bloco:** `/build`.
5. **No fim:** `/pitch`, treinar duas vezes em voz alta, e apresentar.

O relógio aparece sozinho sempre que abres o `claude` na pasta do jogo.

## O que torna a equipa melhor

- **Templates Unity:** 14 scripts prontos e compilados (jogador de plataformas e top-down,
  GameManager, mudança de cena, vida, dano ao tocar, moedas, spawner, áudio, pausa, tremor de
  câmara, câmara que segue, UI). Funcionam no Unity 6 e anteriores e com os dois sistemas de input.
- **MCP for Unity (opcional):** o `gamedev` compila, lê a consola, monta a cena e carrega em Play
  sozinho. Código arbitrário, pacotes e builds pedem sempre confirmação. Guia: [docs/unity-mcp.md](docs/unity-mcp.md).
- **Proteção:** comandos perigosos bloqueados (apagar tudo, push forçado ou para o `main`, ler
  `.env`, coautoria do Claude); builds do Unity e publicação no itch.io pedem confirmação.
- **Poupança de tokens:** inclui as skills [`ponytail`](https://github.com/DietrichGebert/ponytail)
  (MIT) e [`caveman`](https://github.com/JuliusBrussee/caveman) (Apache 2.0), ativas por defeito
  pelo `CLAUDE.md` (código mínimo e respostas curtas; escreve "explica" para respostas normais),
  `CLAUDE.md` curto, um hook impede ler `Library/`, `Temp/`, builds e
  ficheiros enormes, relatórios dos subagentes até 25 linhas, haiku na arte e no som.
- **Memória (Obsidian):** notas curtas em `docs/memoria/` lidas no início de cada sessão.
- **Créditos:** cada recurso e uso de IA fica em `docs/creditos.md`, pronto para o itch.io e o júri.
- **CI no GitHub:** cada pull request valida a configuração dos agentes; `@claude` em issues e PRs.

## Estrutura

```
CLAUDE.md                         regras gerais, motor e fluxo de trabalho
.claude/agents/                   os 12 agentes
.claude/skills/                   comandos (/novo-jogo, /jam, /build...), convencoes-jogo, caveman e ponytail
.claude/skills/convencoes-jogo/templates/   scripts Unity prontos
.claude/hooks/                    relógio da jam, proteção, poupança de tokens, verificações
.claude/settings.json             permissões (incluindo MCP for Unity) e hooks
.mcp.json                         Context7 e Playwright
.claude-plugin/                   manifesto do plugin e do marketplace
hooks/hooks.json                  hooks quando instalado como plugin
scripts/                          validação, testes dos hooks, cópia da equipa para um jogo
docs/unity-mcp.md                 como ligar o Unity aos agentes
docs/memoria/  docs/planos/  docs/licoes.md
```

## Notas

- **Windows:** o `.mcp.json` usa `npx`. Se o Playwright não arrancar, corre uma vez
  `claude mcp add playwright --scope local -- cmd /c npx -y @playwright/mcp@latest`.
- Para desligar a verificação final numa sessão: `AGENTES_SEM_VERIFICACAO=1 claude`.
- Para validar a configuração: `node scripts/validar-config.mjs` e `node scripts/testar-hooks.mjs`.
- Os templates foram compilados contra uma versão simulada da API do Unity; testa-os no editor
  na primeira utilização.

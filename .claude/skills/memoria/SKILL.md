---
name: memoria
description: Cria ou atualiza as notas de memória do projeto em docs/memoria/ (cofre do Obsidian) - estado, estrutura e decisões - para os agentes não terem de explorar o código de cada vez.
argument-hint: "[o que mudou, opcional]"
disable-model-invocation: true
---

# /memoria

Nota extra do Diogo (pode estar vazia): **$ARGUMENTS**

As notas em `docs/memoria/` são a memória curta do projeto. O Diogo vê-as no Obsidian (o cofre
é a pasta `docs/`) e os agentes leem-nas antes de explorar o código. Cada linha que lá está
poupa leituras de ficheiros, por isso as notas têm de ser **curtas, certas e atuais**.

## 1. Ver o que existe

- Se `docs/memoria/` não existir, cria as três notas abaixo a partir do código.
- Se existir, lê as três notas e atualiza só o que mudou: vê `git log --oneline -15`,
  `git diff --stat main...HEAD` e os planos recentes em `docs/planos/`.
- Para perceber a estrutura, usa `git ls-files 'Assets/Scripts' 'Assets/Scenes' 'Assets/Prefabs'`
  (ou o equivalente em Godot ou web) e lê só os scripts principais (`GameManager`, o jogador).
  Cenas e prefabs só por nome, nunca inteiros. Não leias tudo.

## 2. As três notas

### `docs/memoria/estado.md` (no máximo 40 linhas; é lida no início de cada sessão)

```markdown
# Estado de <nome do jogo>

Atualizado: AAAA-MM-DD

## O que é
A frase-núcleo e o motor. Se for uma jam: qual, tema e data da entrega.

## Em que ponto está
- O que já funciona (uma linha por mecânica, ecrã ou nível).
- Bugs conhecidos por corrigir.

## Em curso
- Branch ou tarefa aberta, e o que falta.

## Próximos passos
1. ...

Ver também: [[estrutura]] · [[decisoes]] · [[licoes]]
```

### `docs/memoria/estrutura.md` (mapa do projeto, no máximo 60 linhas)

```markdown
# Estrutura

| Pasta ou ficheiro | O que tem |
| --- | --- |
| `Assets/Scripts/` | scripts do jogo (base nos templates) |
| `Assets/Scenes/` | `Menu`, `Jogo`, `Fim` |
| ... | ... |

## Ficheiros-chave
- `Assets/Scripts/GameManager.cs`: para que serve, numa frase.
- Prefabs principais: `Assets/Prefabs/Player.prefab`, ...

## Como se faz
- Inimigo novo: duplicar o prefab `...` e mudar os valores no Inspector.
```

### `docs/memoria/decisoes.md` (uma linha por decisão, a mais recente em cima)

```markdown
# Decisões

- AAAA-MM-DD: <decisão> - porquê: <razão numa frase>. Plano: [[AAAA-MM-DD-tema]]
```

## 3. Regras de escrita

- Frases curtas, sem texto genérico. Escreve o que um agente novo precisa para começar já.
- Nada de segredos, palavras-passe, tokens nem dados de utilizadores.
- Ligações entre notas no formato do Obsidian: `[[nome-da-nota]]` (sem `.md`).
- Se uma nota passar do limite de linhas, resume: apaga o que já não é verdade ou já não importa.
- Não repitas o que já está no `CLAUDE.md` (stack e comandos) nem em `docs/licoes.md`.

## 4. Obsidian

Se não existir `docs/.obsidian/`, não a cries: o Obsidian cria-a quando o Diogo abrir a pasta
`docs/` como cofre. Garante que o `.gitignore` tem a linha `.obsidian/`.

## 5. Entregar

Faz commit das notas (`docs: atualizar memória do projeto`, sem coautoria do Claude) e diz ao
Diogo, numa linha, o que mudou nas notas.

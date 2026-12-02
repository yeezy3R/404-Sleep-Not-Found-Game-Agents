---
name: rever
description: Revê as alterações atuais com o revisor e o playtester em paralelo e junta tudo num só relatório com o veredicto.
argument-hint: "[branch ou commit de base, por defeito main]"
disable-model-invocation: true
---

# /rever

Base de comparação: `$ARGUMENTS` (se estiver vazio, usa `main`).

1. Confirma que há alterações: `git diff <base>...HEAD --stat` e `git status --short`.
   Se não houver nada, diz isso e para.
2. Chama **em paralelo** os subagentes `revisor` e `playtester`, cada um com a base de comparação.
3. Junta os dois relatórios num só, por esta ordem:
   - bloqueantes (crashes, erros na consola, não dá para ganhar, perder ou voltar a jogar)
   - correções pedidas pelo revisor
   - frustrações encontradas pelo playtester
   - sugestões
4. Acrescenta as linhas `LIÇÃO:` a `docs/licoes.md`, sem repetir lições existentes.
5. Termina com o veredicto: **PRONTO** ou **PRECISA DE CORREÇÕES**, e pergunta ao Diogo se quer
   que as correções sejam feitas.

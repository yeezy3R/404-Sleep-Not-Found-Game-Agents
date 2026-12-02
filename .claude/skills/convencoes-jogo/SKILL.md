---
name: convencoes-jogo
description: Convenções para jogos deste projeto - estrutura de pastas Unity e Godot, scripts, game feel, âmbito em game jams, builds e créditos. Usa ao desenhar, programar ou rever um jogo.
user-invocable: false
---

# Convenções de jogos

## Motor
- **Unity 2D (C#)** por defeito. **Godot** se o Diogo pedir ou o jogo for muito pequeno.
  **Web (Phaser ou canvas)** se tiver de correr no browser ou ir para o itch.io sem build.
- Evita Unreal em projetos curtos: demora a abrir, a compilar e a fazer build.

## Estrutura (Unity)
- `Assets/Scripts/`, `Assets/Scenes/` (`Menu`, `Jogo`, `Fim`), `Assets/Prefabs/`,
  `Assets/Art/`, `Assets/Audio/`.
- `.gitignore` do Unity, no mínimo:
  ```
  /[Ll]ibrary/
  /[Tt]emp/
  /[Oo]bj/
  /[Bb]uild/
  /[Bb]uilds/
  /[Ll]ogs/
  /[Uu]ser[Ss]ettings/
  /[Mm]emoryCaptures/
  *.csproj
  *.sln
  *.user
  *.pidb
  *.booproj
  crashlytics-build.properties
  ```
  Os ficheiros `.meta` **vão** para o Git (sem eles as referências partem-se). Ficheiros grandes
  (`.psd`, `.wav` longos) com Git LFS ou fora do repositório.
- Em **Edit → Project Settings → Editor**: Asset Serialization "Force Text" (é o padrão) para
  as cenas e prefabs se poderem comparar no Git.
- Nomes de scripts em inglês e PascalCase (`PlayerController`), iguais ao nome da classe.

## Scripts
- Um script, uma responsabilidade. O `GameManager` guarda o estado (Menu, AJogar, Pausa, Fim),
  a pontuação e muda de cena; os outros scripts falam com ele, não entre si.
- Valores de afinação em `[SerializeField] private` com `[Tooltip]` curto.
- Referências guardadas no `Awake`/`Start`; nada de `Find`/`GetComponent` no `Update`.
- Input em `Update`, física em `FixedUpdate`. `Input.GetAxis` por defeito; o novo Input System
  só se o projeto já o tiver.
- Comentários em português a explicar o porquê.

## Templates (Unity) — usa-os antes de escrever do zero
Scripts prontos e comentados na pasta `templates/` ao lado deste `SKILL.md` (no repositório:
`.claude/skills/convencoes-jogo/templates/`; como plugin: dentro da pasta do plugin). Copia os que o MVP precisa para `Assets/Scripts/` e adapta; não os reescrevas.

| Script | Para quê | Depende de |
| --- | --- | --- |
| `Controls` | Input de teclado e comando; funciona com o Input antigo e com o novo Input System | - |
| `GameManager` | Estado (a jogar, pausa, vitória, derrota), pontos, tempo limite, painéis de fim | `SceneLoader` |
| `SceneLoader` | Mudar de cena, recomeçar e sair; métodos para os botões da UI | - |
| `PlayerPlatformer` | Plataformas com coyote time, input buffer e salto variável | `Controls`, `AudioManager` |
| `PlayerTopDown` | Movimento visto de cima em 8 direções | `Controls` |
| `Health` | Vida, invencibilidade com piscar, dano, morte, pontos ao morrer | `GameManager`, `AudioManager`, `CameraShake` |
| `DamageOnTouch` | Espinhos, inimigos e lava que magoam ao tocar, com empurrão | `Health` |
| `Collectible` | Moedas, itens e objetivo final (trigger) | `GameManager`, `AudioManager` |
| `Spawner` | Cria inimigos ou objetos cada vez mais depressa, com limite | `GameManager` |
| `AudioManager` | Música e efeitos com variação de tom; passa entre cenas | - |
| `PauseMenu` | Pausa com Esc, P ou Start | `GameManager`, `Controls` |
| `CameraShake` | Tremor de câmara | - |
| `FollowCamera` | Câmara que segue o jogador com suavidade e limites | - |
| `ScoreUI` | Pontos, tempo e vida no ecrã (TextMeshPro) e resultado no ecrã final | `GameManager`, `Health` |

Copia sempre também as dependências. Os templates usam `rb.linearVelocity` no Unity 6 e
`rb.velocity` nas versões antigas, e o `Controls` evita o erro do `Input.GetAxis` nos projetos
novos do Unity 6 (que vêm só com o novo Input System).

## Game feel (só depois de a mecânica funcionar)
- Resposta imediata ao input, coyote time e input buffer no salto.
- Feedback em cada ação: som, partículas, pequeno tremor de ecrã, flash ao levar dano.
- Câmara a seguir com suavidade (Cinemachine, se estiver instalado).

## Âmbito em game jams
- 1 mecânica, 1 nível ou ciclo repetível, vitória ou derrota, 2 a 5 minutos de jogo.
- Jogável do início ao fim **antes** de tratar da arte.
- Build no fim do penúltimo bloco de trabalho, nunca no último minuto. Testa o build noutro PC.
- Controlos explicados dentro do jogo e ecrã de título com o nome do jogo.

## Créditos
- `docs/creditos.md` com todos os recursos de terceiros e todo o uso de IA (arte, som, código).

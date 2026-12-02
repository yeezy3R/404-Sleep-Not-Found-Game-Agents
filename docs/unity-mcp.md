# Ligar o Unity aos agentes (MCP for Unity)

Com o MCP ligado, o agente `gamedev` compila os scripts, lê a consola do Unity, monta a cena e
carrega em Play sozinho, em vez de te dar passos manuais. Usamos o **MCP for Unity** da
CoplayDev: grátis, open source (MIT), para Unity 2021.3 LTS até 6.x.

O Unity tem de estar **aberto com o projeto** enquanto trabalhas no Claude Code.

## Instalar (uma vez por PC, ~15 minutos)

1. Instala o **Python 3.10+** e o **uv** (https://docs.astral.sh/uv/). No Windows, no PowerShell:
   `powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"`
2. Abre o projeto no Unity.
3. `Window > Package Manager` → `+` → `Add package from git URL` e cola:
   `https://github.com/CoplayDev/unity-mcp.git?path=/MCPForUnity#main`
   (para uma versão fixa, troca `#main` pela última tag em
   https://github.com/CoplayDev/unity-mcp/releases, por exemplo `#v10.3.0`).
4. `Window > MCP for Unity` → `Configure All Detected Clients`. Se o Claude Code não aparecer,
   o mesmo painel mostra o comando para o registar à mão, parecido com:
   `claude mcp add --scope local --transport http UnityMCP http://127.0.0.1:8080/mcp`
   (copia o do painel: o endereço pode ser diferente).
5. Na pasta do projeto, corre `claude` e depois `/mcp`: o `UnityMCP` tem de aparecer ligado.

## Testar

No Claude Code: "Cria um cubo na origem com um Rigidbody e diz-me se há erros na consola."
Se o cubo aparecer na cena do Unity, está tudo ligado.

## Segurança

- O servidor só corre no teu PC (localhost).
- Ler a consola e recompilar não pedem confirmação. Executar código C# arbitrário
  (`execute_code`), instalar pacotes, fazer builds e correr itens de menu **pedem sempre** (ver
  `.claude/settings.json`).
- O pacote traz também ferramentas para gerar imagens, sons e modelos 3D; podem usar serviços
  externos ou pagos, por isso o `gamedev` só as usa com a tua aprovação.

## Se der problemas

- "uv Not Found": instala o uv (passo 1) ou escolhe a pasta dele no painel `MCP for Unity`.
- O `UnityMCP` não aparece no `/mcp`: confirma que o Unity está aberto e volta a carregar em
  `Configure` no painel; depois reinicia o `claude`.
- Mais ajuda: https://github.com/CoplayDev/unity-mcp
- Numa game jam, se não ficar a funcionar em 30 minutos, desliga-o e continua sem ele: o
  `gamedev` volta a dar-te os passos manuais.

using TMPro;
using UnityEngine;

// Mostra a pontuação, o tempo e a vida no ecrã. Arrasta os textos TextMeshPro que quiseres usar
// (os que ficarem vazios são ignorados). Põe-no num objeto do Canvas.
public class ScoreUI : MonoBehaviour
{
    [SerializeField] private TMP_Text scoreText;
    [SerializeField] private TMP_Text timeText;
    [SerializeField] private TMP_Text healthText;
    [Tooltip("Vida do jogador (opcional).")]
    [SerializeField] private Health playerHealth;
    [Tooltip("Texto da pontuação no ecrã final (cena Fim). Mostra o resultado guardado.")]
    [SerializeField] private TMP_Text finalResultText;

    private GameManager game;

    private void Start()
    {
        game = GameManager.Instance;
        if (game != null)
        {
            game.ScoreChanged += ShowScore;
            ShowScore(game.Score);
        }
        if (playerHealth != null)
        {
            playerHealth.onHealthChanged.AddListener(ShowHealth);
            ShowHealth(playerHealth.Current);
        }
        if (finalResultText != null)
        {
            finalResultText.text = (GameManager.LastWon ? "Ganhaste!" : "Perdeste!") + $"\nPontos: {GameManager.LastScore}";
        }
    }

    private void OnDestroy()
    {
        if (game != null) game.ScoreChanged -= ShowScore;
        if (playerHealth != null) playerHealth.onHealthChanged.RemoveListener(ShowHealth);
    }

    private void Update()
    {
        if (timeText == null || game == null) return;
        int t = Mathf.CeilToInt(game.TimeLeft);
        timeText.text = $"{t / 60}:{t % 60:00}";
    }

    private void ShowScore(int score)
    {
        if (scoreText != null) scoreText.text = $"Pontos: {score}";
    }

    private void ShowHealth(int value)
    {
        if (healthText != null) healthText.text = $"Vida: {value}";
    }
}

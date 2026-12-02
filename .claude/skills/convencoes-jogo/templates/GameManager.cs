using System;
using UnityEngine;

// Guarda o estado do jogo (a jogar, pausa, vitória, derrota) e a pontuação.
// Um só por cena de jogo. Os outros scripts chamam GameManager.Instance.AddScore(10), .Win(), .Lose().
public class GameManager : MonoBehaviour
{
    public enum State { Playing, Paused, Won, Lost }

    public static GameManager Instance { get; private set; }

    [Tooltip("Pontos para ganhar. 0 = não se ganha por pontos.")]
    [SerializeField] private int scoreToWin = 0;
    [Tooltip("Segundos de jogo. 0 = sem limite de tempo.")]
    [SerializeField] private float timeLimit = 0f;
    [Tooltip("Cena carregada ao ganhar ou perder (vazio = fica na mesma cena e mostra os painéis).")]
    [SerializeField] private string endScene = "";
    [SerializeField] private GameObject winPanel;
    [SerializeField] private GameObject losePanel;

    public State Current { get; private set; } = State.Playing;
    public int Score { get; private set; }
    public float TimeLeft { get; private set; }

    public event Action<int> ScoreChanged;
    public event Action<State> StateChanged;

    // Guardado entre cenas para o ecrã final mostrar o resultado.
    public static int LastScore;
    public static bool LastWon;

    private void Awake()
    {
        Instance = this;
        Time.timeScale = 1f;
        TimeLeft = timeLimit;
        if (winPanel != null) winPanel.SetActive(false);
        if (losePanel != null) losePanel.SetActive(false);
    }

    private void OnDestroy()
    {
        if (Instance == this) Instance = null;
    }

    private void Update()
    {
        if (Current != State.Playing || timeLimit <= 0f) return;
        TimeLeft -= Time.deltaTime;
        if (TimeLeft <= 0f)
        {
            TimeLeft = 0f;
            // Sem objetivo de pontos, sobreviver até ao fim é ganhar.
            if (scoreToWin > 0) Lose(); else Win();
        }
    }

    public void AddScore(int amount)
    {
        if (Current != State.Playing) return;
        Score += amount;
        ScoreChanged?.Invoke(Score);
        if (scoreToWin > 0 && Score >= scoreToWin) Win();
    }

    public void Win() => End(State.Won, winPanel);
    public void Lose() => End(State.Lost, losePanel);

    public void SetPaused(bool paused)
    {
        if (Current != State.Playing && Current != State.Paused) return;
        Current = paused ? State.Paused : State.Playing;
        Time.timeScale = paused ? 0f : 1f;
        StateChanged?.Invoke(Current);
    }

    public void Restart() => SceneLoader.ReloadCurrent();

    private void End(State result, GameObject panel)
    {
        if (Current == State.Won || Current == State.Lost) return;
        Current = result;
        LastScore = Score;
        LastWon = result == State.Won;
        StateChanged?.Invoke(Current);

        if (!string.IsNullOrEmpty(endScene))
        {
            SceneLoader.Load(endScene);
            return;
        }
        Time.timeScale = 0f;
        if (panel != null) panel.SetActive(true);
    }
}

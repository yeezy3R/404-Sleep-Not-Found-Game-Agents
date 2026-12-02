using UnityEngine;

// Esc, P ou Start abrem e fecham o painel de pausa. Liga os botões do painel a Resume(),
// GameManager.Restart() (pelo objeto do GameManager) ou SceneLoader.LoadScene("Menu").
public class PauseMenu : MonoBehaviour
{
    [SerializeField] private GameObject pausePanel;

    private void Start()
    {
        if (pausePanel != null) pausePanel.SetActive(false);
    }

    private void Update()
    {
        if (!Controls.PausePressed() || GameManager.Instance == null) return;
        bool paused = GameManager.Instance.Current == GameManager.State.Paused;
        SetPaused(!paused);
    }

    public void Resume() => SetPaused(false);

    private void SetPaused(bool paused)
    {
        if (GameManager.Instance == null) return;
        GameManager.Instance.SetPaused(paused);
        // Só abre o painel se o jogo aceitou a pausa (não pausa depois de ganhar ou perder).
        if (pausePanel != null) pausePanel.SetActive(GameManager.Instance.Current == GameManager.State.Paused);
    }
}

using UnityEngine;
using UnityEngine.SceneManagement;

// Muda de cena. As cenas têm de estar em File > Build Profiles (ou Build Settings) > Scene List.
// Nos botões da UI: adiciona este script a um objeto e liga o OnClick a LoadScene("Jogo") ou Quit().
public class SceneLoader : MonoBehaviour
{
    public static void Load(string sceneName)
    {
        Time.timeScale = 1f;
        SceneManager.LoadScene(sceneName);
    }

    public static void ReloadCurrent()
    {
        Time.timeScale = 1f;
        SceneManager.LoadScene(SceneManager.GetActiveScene().buildIndex);
    }

    // Métodos de instância para ligar no OnClick dos botões (o Inspector não mostra métodos estáticos).
    public void LoadScene(string sceneName) => Load(sceneName);
    public void Reload() => ReloadCurrent();

    public void Quit()
    {
#if UNITY_EDITOR
        UnityEditor.EditorApplication.isPlaying = false;
#else
        Application.Quit();
#endif
    }
}

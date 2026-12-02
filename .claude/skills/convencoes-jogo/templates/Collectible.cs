using UnityEngine;

// Moeda, item ou objetivo que o jogador apanha ao tocar. Precisa de um Collider2D com
// "Is Trigger" ligado. O jogador tem de ter a tag "Player".
public class Collectible : MonoBehaviour
{
    [SerializeField] private int points = 1;
    [Tooltip("Ligado: apanhar isto ganha o jogo (por exemplo a chave ou a saída).")]
    [SerializeField] private bool winsGame = false;
    [SerializeField] private AudioClip pickupSound;
    [SerializeField] private GameObject pickupEffect;

    private void OnTriggerEnter2D(Collider2D other)
    {
        if (!other.CompareTag("Player")) return;

        if (pickupSound != null && AudioManager.Instance != null) AudioManager.Instance.PlaySfx(pickupSound);
        if (pickupEffect != null) Instantiate(pickupEffect, transform.position, Quaternion.identity);

        var game = GameManager.Instance;
        if (game != null)
        {
            if (points != 0) game.AddScore(points);
            if (winsGame) game.Win();
        }
        Destroy(gameObject);
    }
}

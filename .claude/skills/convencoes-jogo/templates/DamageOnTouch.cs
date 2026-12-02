using UnityEngine;

// Faz dano a quem tocar (espinhos, inimigos, lava). Funciona com colisão normal e com trigger.
// Por defeito só magoa objetos com a tag "Player".
public class DamageOnTouch : MonoBehaviour
{
    [SerializeField] private int damage = 1;
    [SerializeField] private string targetTag = "Player";
    [Tooltip("Ligado: empurra o alvo para trás ao magoar.")]
    [SerializeField] private float knockback = 8f;

    private void OnCollisionEnter2D(Collision2D collision) => TryHurt(collision.collider);
    private void OnCollisionStay2D(Collision2D collision) => TryHurt(collision.collider);
    private void OnTriggerEnter2D(Collider2D other) => TryHurt(other);
    private void OnTriggerStay2D(Collider2D other) => TryHurt(other);

    private void TryHurt(Collider2D other)
    {
        if (!string.IsNullOrEmpty(targetTag) && !other.CompareTag(targetTag)) return;
        var health = other.GetComponentInParent<Health>();
        if (health == null) return;

        int before = health.Current;
        health.TakeDamage(damage);
        // Só empurra se o dano entrou (não durante a invencibilidade).
        if (health.Current < before && knockback > 0f && other.attachedRigidbody != null)
        {
            Vector2 dir = ((Vector2)(other.transform.position - transform.position)).normalized + Vector2.up * 0.5f;
            other.attachedRigidbody.AddForce(dir.normalized * knockback, ForceMode2D.Impulse);
        }
    }
}

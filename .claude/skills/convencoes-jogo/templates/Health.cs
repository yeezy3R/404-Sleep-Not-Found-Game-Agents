using UnityEngine;
using UnityEngine.Events;

// Vida para o jogador ou para inimigos, com invencibilidade curta e piscar ao levar dano.
// Noutros scripts: other.GetComponent<Health>()?.TakeDamage(1);
public class Health : MonoBehaviour
{
    [SerializeField] private int maxHealth = 3;
    [Tooltip("Segundos sem levar dano depois de ser atingido.")]
    [SerializeField] private float invincibleTime = 0.8f;
    [Tooltip("Ligado no jogador: ao morrer, chama GameManager.Lose().")]
    [SerializeField] private bool isPlayer = false;
    [Tooltip("Pontos dados ao morrer (para inimigos).")]
    [SerializeField] private int scoreOnDeath = 0;
    [SerializeField] private AudioClip hurtSound;
    [SerializeField] private AudioClip deathSound;

    public UnityEvent<int> onHealthChanged;
    public UnityEvent onDeath;

    public int Current { get; private set; }
    public int Max => maxHealth;
    public bool IsDead => Current <= 0;

    private float invincibleTimer;
    private SpriteRenderer sprite;

    private void Awake()
    {
        Current = maxHealth;
        sprite = GetComponentInChildren<SpriteRenderer>();
    }

    private void Update()
    {
        if (invincibleTimer <= 0f) return;
        invincibleTimer -= Time.deltaTime;
        // Pisca enquanto está invencível.
        if (sprite != null) sprite.enabled = invincibleTimer <= 0f || Mathf.Repeat(invincibleTimer, 0.15f) > 0.075f;
    }

    public void TakeDamage(int amount)
    {
        if (IsDead || invincibleTimer > 0f || amount <= 0) return;
        Current = Mathf.Max(Current - amount, 0);
        onHealthChanged?.Invoke(Current);

        if (IsDead)
        {
            Die();
            return;
        }
        invincibleTimer = invincibleTime;
        Play(hurtSound);
        if (isPlayer && CameraShake.Instance != null) CameraShake.Instance.Shake(0.15f, 0.2f);
    }

    public void Heal(int amount)
    {
        if (IsDead || amount <= 0) return;
        Current = Mathf.Min(Current + amount, maxHealth);
        onHealthChanged?.Invoke(Current);
    }

    private void Die()
    {
        Play(deathSound);
        onDeath?.Invoke();
        if (sprite != null) sprite.enabled = true;

        if (isPlayer)
        {
            if (GameManager.Instance != null) GameManager.Instance.Lose();
            return;
        }
        if (scoreOnDeath != 0 && GameManager.Instance != null) GameManager.Instance.AddScore(scoreOnDeath);
        Destroy(gameObject);
    }

    private static void Play(AudioClip clip)
    {
        if (clip != null && AudioManager.Instance != null) AudioManager.Instance.PlaySfx(clip);
    }
}

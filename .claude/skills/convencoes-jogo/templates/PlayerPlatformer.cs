using UnityEngine;

// Jogador de plataformas 2D com coyote time, input buffer e salto de altura variável.
// Precisa de: Rigidbody2D (Freeze Rotation Z ligado), Collider2D, e um objeto filho "GroundCheck"
// nos pés. O chão tem de estar na layer escolhida em Ground Layer.
[RequireComponent(typeof(Rigidbody2D))]
public class PlayerPlatformer : MonoBehaviour
{
    [Header("Movimento")]
    [SerializeField] private float moveSpeed = 8f;
    [Tooltip("Quão depressa chega à velocidade máxima. Mais alto = mais preciso.")]
    [SerializeField] private float acceleration = 60f;

    [Header("Salto")]
    [SerializeField] private float jumpForce = 14f;
    [Tooltip("Segundos em que ainda pode saltar depois de sair da plataforma.")]
    [SerializeField] private float coyoteTime = 0.1f;
    [Tooltip("Segundos em que um salto carregado cedo demais ainda conta ao tocar no chão.")]
    [SerializeField] private float jumpBuffer = 0.1f;
    [Tooltip("Gravidade extra a cair, para o salto não parecer de lua.")]
    [SerializeField] private float fallGravityMultiplier = 2f;

    [Header("Chão")]
    [SerializeField] private Transform groundCheck;
    [SerializeField] private float groundCheckRadius = 0.15f;
    [SerializeField] private LayerMask groundLayer;

    [Header("Opcional")]
    [SerializeField] private AudioClip jumpSound;

    private Rigidbody2D rb;
    private SpriteRenderer sprite;
    private Animator animator;
    private float baseGravity;
    private float inputX;
    private float coyoteTimer;
    private float bufferTimer;
    private bool isGrounded;

    private void Awake()
    {
        rb = GetComponent<Rigidbody2D>();
        sprite = GetComponentInChildren<SpriteRenderer>();
        animator = GetComponentInChildren<Animator>();
        baseGravity = rb.gravityScale;
    }

    private void Update()
    {
        inputX = Controls.Horizontal();

        coyoteTimer = isGrounded ? coyoteTime : coyoteTimer - Time.deltaTime;
        bufferTimer = Controls.JumpPressed() ? jumpBuffer : bufferTimer - Time.deltaTime;

        if (bufferTimer > 0f && coyoteTimer > 0f)
        {
            Vector2 v = GetVelocity();
            SetVelocity(new Vector2(v.x, jumpForce));
            bufferTimer = 0f;
            coyoteTimer = 0f;
            if (jumpSound != null && AudioManager.Instance != null) AudioManager.Instance.PlaySfx(jumpSound);
        }

        // Largar o botão a subir corta o salto: salto curto ou alto conforme o tempo carregado.
        if (!Controls.JumpHeld() && GetVelocity().y > 0f)
        {
            Vector2 v = GetVelocity();
            SetVelocity(new Vector2(v.x, v.y * 0.5f));
        }

        if (sprite != null && Mathf.Abs(inputX) > 0.01f) sprite.flipX = inputX < 0f;
        if (animator != null)
        {
            animator.SetFloat("Speed", Mathf.Abs(inputX));
            animator.SetBool("Grounded", isGrounded);
        }
    }

    private void FixedUpdate()
    {
        isGrounded = groundCheck != null &&
            Physics2D.OverlapCircle(groundCheck.position, groundCheckRadius, groundLayer) != null;

        Vector2 v = GetVelocity();
        float targetX = inputX * moveSpeed;
        float newX = Mathf.MoveTowards(v.x, targetX, acceleration * Time.fixedDeltaTime);
        SetVelocity(new Vector2(newX, v.y));

        rb.gravityScale = v.y < 0f ? baseGravity * fallGravityMultiplier : baseGravity;
    }

    // O Unity 6 mudou o nome de velocity para linearVelocity; isto funciona nas duas versões.
    private Vector2 GetVelocity()
    {
#if UNITY_6000_0_OR_NEWER
        return rb.linearVelocity;
#else
        return rb.velocity;
#endif
    }

    private void SetVelocity(Vector2 v)
    {
#if UNITY_6000_0_OR_NEWER
        rb.linearVelocity = v;
#else
        rb.velocity = v;
#endif
    }

    private void OnDrawGizmosSelected()
    {
        if (groundCheck == null) return;
        Gizmos.color = Color.yellow;
        Gizmos.DrawWireSphere(groundCheck.position, groundCheckRadius);
    }
}

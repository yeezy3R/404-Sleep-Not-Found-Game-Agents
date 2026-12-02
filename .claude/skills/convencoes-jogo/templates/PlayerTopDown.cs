using UnityEngine;

// Jogador visto de cima (8 direções). Precisa de: Rigidbody2D com Gravity Scale 0 e
// Freeze Rotation Z ligado, e um Collider2D.
[RequireComponent(typeof(Rigidbody2D))]
public class PlayerTopDown : MonoBehaviour
{
    [SerializeField] private float moveSpeed = 6f;
    [Tooltip("Quão depressa chega à velocidade máxima e para. Mais alto = mais preciso.")]
    [SerializeField] private float acceleration = 50f;

    private Rigidbody2D rb;
    private SpriteRenderer sprite;
    private Animator animator;
    private Vector2 input;

    // Última direção em que andou (útil para disparar ou interagir).
    public Vector2 Facing { get; private set; } = Vector2.down;

    private void Awake()
    {
        rb = GetComponent<Rigidbody2D>();
        sprite = GetComponentInChildren<SpriteRenderer>();
        animator = GetComponentInChildren<Animator>();
    }

    private void Update()
    {
        // Normalizar evita andar mais depressa na diagonal.
        input = Vector2.ClampMagnitude(new Vector2(Controls.Horizontal(), Controls.Vertical()), 1f);
        if (input.sqrMagnitude > 0.01f) Facing = input.normalized;

        if (sprite != null && Mathf.Abs(input.x) > 0.01f) sprite.flipX = input.x < 0f;
        if (animator != null) animator.SetFloat("Speed", input.magnitude);
    }

    private void FixedUpdate()
    {
#if UNITY_6000_0_OR_NEWER
        rb.linearVelocity = Vector2.MoveTowards(rb.linearVelocity, input * moveSpeed, acceleration * Time.fixedDeltaTime);
#else
        rb.velocity = Vector2.MoveTowards(rb.velocity, input * moveSpeed, acceleration * Time.fixedDeltaTime);
#endif
    }
}

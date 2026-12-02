using UnityEngine;

// Tremor de câmara para dar impacto (dano, explosões). Põe-no na Main Camera.
// Noutros scripts: CameraShake.Instance.Shake(0.2f, 0.15f);
// Se a câmara segue o jogador, põe este script num objeto pai da câmara ou num filho, não nos dois.
public class CameraShake : MonoBehaviour
{
    public static CameraShake Instance { get; private set; }

    private Vector3 startLocalPos;
    private float timeLeft;
    private float duration;
    private float strength;

    private void Awake()
    {
        Instance = this;
        startLocalPos = transform.localPosition;
    }

    private void OnDestroy()
    {
        if (Instance == this) Instance = null;
    }

    public void Shake(float shakeDuration, float shakeStrength)
    {
        // Um tremor mais forte substitui um mais fraco que ainda esteja a decorrer.
        if (shakeStrength < strength && timeLeft > 0f) return;
        duration = timeLeft = shakeDuration;
        strength = shakeStrength;
    }

    private void LateUpdate()
    {
        if (timeLeft <= 0f) return;
        // unscaledDeltaTime: o tremor acaba mesmo com o jogo em pausa.
        timeLeft -= Time.unscaledDeltaTime;
        if (timeLeft <= 0f)
        {
            transform.localPosition = startLocalPos;
            strength = 0f;
            return;
        }
        float fade = timeLeft / duration;
        transform.localPosition = startLocalPos + (Vector3)(Random.insideUnitCircle * strength * fade);
    }
}

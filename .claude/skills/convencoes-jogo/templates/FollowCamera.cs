using UnityEngine;

// Câmara que segue o alvo com suavidade, sem precisar do Cinemachine.
// Põe-na num objeto vazio "CameraRig" e a Main Camera como filha (assim o CameraShake na câmara
// não luta com o seguimento).
public class FollowCamera : MonoBehaviour
{
    [SerializeField] private Transform target;
    [Tooltip("Tempo para apanhar o alvo. Mais baixo = mais colado.")]
    [SerializeField] private float smoothTime = 0.15f;
    [SerializeField] private Vector2 offset = new Vector2(0f, 1f);
    [Tooltip("Limites do nível (opcional). Desligado se min = max.")]
    [SerializeField] private Vector2 minPosition;
    [SerializeField] private Vector2 maxPosition;

    private Vector3 velocity;

    private void LateUpdate()
    {
        if (target == null) return;
        Vector3 goal = new Vector3(target.position.x + offset.x, target.position.y + offset.y, transform.position.z);
        if (minPosition != maxPosition)
        {
            goal.x = Mathf.Clamp(goal.x, minPosition.x, maxPosition.x);
            goal.y = Mathf.Clamp(goal.y, minPosition.y, maxPosition.y);
        }
        transform.position = Vector3.SmoothDamp(transform.position, goal, ref velocity, smoothTime);
    }
}

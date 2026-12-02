using System.Collections.Generic;
using UnityEngine;

// Cria inimigos, moedas ou obstáculos de tempos a tempos, cada vez mais depressa.
// Arrasta prefabs para Prefabs e objetos vazios para Spawn Points.
public class Spawner : MonoBehaviour
{
    [SerializeField] private GameObject[] prefabs;
    [SerializeField] private Transform[] spawnPoints;
    [SerializeField] private float startInterval = 2f;
    [SerializeField] private float minInterval = 0.5f;
    [Tooltip("Quanto o intervalo diminui a cada criação. 0 = sempre igual.")]
    [SerializeField] private float speedUpPerSpawn = 0.03f;
    [Tooltip("Máximo de objetos vivos ao mesmo tempo. 0 = sem limite.")]
    [SerializeField] private int maxAlive = 20;

    private readonly List<GameObject> alive = new List<GameObject>();
    private float interval;
    private float timer;

    private void Start()
    {
        interval = startInterval;
        timer = interval;
    }

    private void Update()
    {
        if (prefabs == null || prefabs.Length == 0 || spawnPoints == null || spawnPoints.Length == 0) return;
        if (GameManager.Instance != null && GameManager.Instance.Current != GameManager.State.Playing) return;

        timer -= Time.deltaTime;
        if (timer > 0f) return;
        timer = interval;
        interval = Mathf.Max(minInterval, interval - speedUpPerSpawn);

        // Objetos destruídos passam a ser "null" no Unity: tira-os da lista antes de contar.
        alive.RemoveAll(o => o == null);
        if (maxAlive > 0 && alive.Count >= maxAlive) return;

        var prefab = prefabs[Random.Range(0, prefabs.Length)];
        var point = spawnPoints[Random.Range(0, spawnPoints.Length)];
        alive.Add(Instantiate(prefab, point.position, Quaternion.identity));
    }
}

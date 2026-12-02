using UnityEngine;

// Toca música e efeitos sonoros. Põe-no num objeto na primeira cena (Menu): passa entre cenas.
// Noutros scripts: AudioManager.Instance.PlaySfx(clip);
public class AudioManager : MonoBehaviour
{
    public static AudioManager Instance { get; private set; }

    [SerializeField] private AudioClip music;
    [Range(0f, 1f)] [SerializeField] private float musicVolume = 0.5f;
    [Range(0f, 1f)] [SerializeField] private float sfxVolume = 0.8f;
    [Tooltip("Variação aleatória do tom, para o mesmo som não cansar.")]
    [Range(0f, 0.3f)] [SerializeField] private float pitchVariation = 0.08f;

    private AudioSource musicSource;
    private AudioSource sfxSource;

    private void Awake()
    {
        if (Instance != null && Instance != this)
        {
            Destroy(gameObject);
            return;
        }
        Instance = this;
        DontDestroyOnLoad(gameObject);

        musicSource = gameObject.AddComponent<AudioSource>();
        musicSource.loop = true;
        musicSource.volume = musicVolume;
        sfxSource = gameObject.AddComponent<AudioSource>();

        if (music != null) PlayMusic(music);
    }

    public void PlaySfx(AudioClip clip, float volume = 1f)
    {
        if (clip == null) return;
        sfxSource.pitch = 1f + Random.Range(-pitchVariation, pitchVariation);
        sfxSource.PlayOneShot(clip, sfxVolume * volume);
    }

    public void PlayMusic(AudioClip clip)
    {
        if (clip == null || musicSource.clip == clip) return;
        musicSource.clip = clip;
        musicSource.Play();
    }

    public void SetMusicVolume(float value)
    {
        musicVolume = Mathf.Clamp01(value);
        musicSource.volume = musicVolume;
    }

    public void SetSfxVolume(float value) => sfxVolume = Mathf.Clamp01(value);
}

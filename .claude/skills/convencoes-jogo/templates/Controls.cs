using UnityEngine;
#if ENABLE_INPUT_SYSTEM && !ENABLE_LEGACY_INPUT_MANAGER
using UnityEngine.InputSystem;
#endif

// Lê o input do teclado e do comando num só sítio. Funciona com o Input Manager antigo e com o
// novo Input System (os projetos novos do Unity 6 vêm só com o novo, e o Input.GetAxis dá erro).
public static class Controls
{
#if ENABLE_INPUT_SYSTEM && !ENABLE_LEGACY_INPUT_MANAGER
    public static float Horizontal()
    {
        float x = 0f;
        var k = Keyboard.current;
        if (k != null)
        {
            if (k.aKey.isPressed || k.leftArrowKey.isPressed) x -= 1f;
            if (k.dKey.isPressed || k.rightArrowKey.isPressed) x += 1f;
        }
        var g = Gamepad.current;
        if (g != null && Mathf.Abs(g.leftStick.x.ReadValue()) > 0.2f) x = g.leftStick.x.ReadValue();
        return Mathf.Clamp(x, -1f, 1f);
    }

    public static float Vertical()
    {
        float y = 0f;
        var k = Keyboard.current;
        if (k != null)
        {
            if (k.sKey.isPressed || k.downArrowKey.isPressed) y -= 1f;
            if (k.wKey.isPressed || k.upArrowKey.isPressed) y += 1f;
        }
        var g = Gamepad.current;
        if (g != null && Mathf.Abs(g.leftStick.y.ReadValue()) > 0.2f) y = g.leftStick.y.ReadValue();
        return Mathf.Clamp(y, -1f, 1f);
    }

    public static bool JumpPressed()
    {
        var k = Keyboard.current;
        var g = Gamepad.current;
        return (k != null && (k.spaceKey.wasPressedThisFrame || k.wKey.wasPressedThisFrame || k.upArrowKey.wasPressedThisFrame))
            || (g != null && g.buttonSouth.wasPressedThisFrame);
    }

    public static bool JumpHeld()
    {
        var k = Keyboard.current;
        var g = Gamepad.current;
        return (k != null && (k.spaceKey.isPressed || k.wKey.isPressed || k.upArrowKey.isPressed))
            || (g != null && g.buttonSouth.isPressed);
    }

    public static bool ActionPressed()
    {
        var k = Keyboard.current;
        var g = Gamepad.current;
        return (k != null && (k.jKey.wasPressedThisFrame || k.zKey.wasPressedThisFrame))
            || (g != null && g.buttonWest.wasPressedThisFrame)
            || (Mouse.current != null && Mouse.current.leftButton.wasPressedThisFrame);
    }

    public static bool PausePressed()
    {
        var k = Keyboard.current;
        var g = Gamepad.current;
        return (k != null && (k.escapeKey.wasPressedThisFrame || k.pKey.wasPressedThisFrame))
            || (g != null && g.startButton.wasPressedThisFrame);
    }
#else
    public static float Horizontal() => Input.GetAxisRaw("Horizontal");
    public static float Vertical() => Input.GetAxisRaw("Vertical");
    public static bool JumpPressed() => Input.GetButtonDown("Jump") || Input.GetKeyDown(KeyCode.W) || Input.GetKeyDown(KeyCode.UpArrow);
    public static bool JumpHeld() => Input.GetButton("Jump") || Input.GetKey(KeyCode.W) || Input.GetKey(KeyCode.UpArrow);
    public static bool ActionPressed() => Input.GetKeyDown(KeyCode.J) || Input.GetKeyDown(KeyCode.Z) || Input.GetMouseButtonDown(0);
    public static bool PausePressed() => Input.GetKeyDown(KeyCode.Escape) || Input.GetKeyDown(KeyCode.P);
#endif
}

# Proton 1.2.5 — viewport reset

`window.reset()` resets visual state without restarting the interpreter or closing the window.

- `graphics.Window`: clears canvas pixels and resets the drawing context (including transforms and saved state). Existing update/draw callbacks continue; the next draw can paint again. An attached overlay restores controls and style captured at the first `run()` with an overlay.
- `ui.Window`: restores the controls, values, positions, style and callbacks captured at first `show()`. Reset works while hidden without showing the window. Before first show or after close it does nothing.
- `game.World`: restores sprites, tilemaps, particles and camera captured at first `run()`; callbacks remain registered.
- `atom.Scene`: restores objects, camera, light and background captured at first render/run (or reset if called earlier).

Reset does not undo external variables, closures, timers, network requests, storage, audio, or arbitrary application/physics state. Reset those explicitly in your game logic. Calling reset during a draw does not prevent later commands in that callback from drawing again. It does not reopen a closed window.

```proton
import ui
var window = ui.Window("Reset test", 320, 240)
var label = ui.Label("Original")
var change = ui.Button("Change")
var reset = ui.Button("Reset")
change.onClick { label.text = "Changed" }
reset.onClick { window.reset() }
window.add(label)
window.add(change)
window.add(reset)
window.show()
```

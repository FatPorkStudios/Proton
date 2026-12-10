# Proton 1.2.1: optional UI styling and Fusion overlays

All existing UI constructors still work without styles. Pass a map as the second argument to Label, Button, TextField and Dropdown, fourth argument to Slider and Window. A Panel accepts a style map as its first argument. Change a control's `.style` map or replace it to update styling; `.visible = false` hides it. Panels and windows accept add(control) and remove(control).

Style keys: background, color, borderColor, borderWidth, radius, padding, gap, width, height, fontSize, fontWeight, opacity, align, justify, direction, textAlign, margin, position, left, top, right, bottom. Numeric size values use pixels; CSS size strings such as "50%" are allowed. Panel alignment accepts start, center, end; direction accepts row or column. Absolute positioning applies to controls, not panels. Arbitrary CSS and URLs are not supported.

Attach one panel with graphics.Window.overlay(panel) or game.World.overlay(panel) before run(). It uses the same frame loop and viewport as the game. Labels and empty overlay space let pointer input reach the canvas; interactive controls intercept pointer input. A button can modify game variables or close the game. This does not automatically pause the game; use a boolean in your update callback. Atom scenes and nested panels are not supported by this update. Coordinates are CSS pixels, not canvas pixels when scaled.

```proton
import graphics
import ui
var w = graphics.Window(320, 240, "Overlay")
var panel = ui.Panel({"direction": "row", "gap": 8})
var score = ui.Label("Score", {"color": "white"})
var button = ui.Button("Close", {"background": "#3355ff", "radius": 12})
button.onClick { w.close() }
panel.add(score)
panel.add(button)
w.overlay(panel)
w.draw(c) { c.clear("black") }
w.run()
```

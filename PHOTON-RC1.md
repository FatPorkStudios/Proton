# Photon 0.7 RC1 Preview

This build preserves Beta 1 APIs and adds physics raycasting and shape-aware collision detection.

```proton
import physics
var world = physics.World(0, 500)
var wall = world.rectangle(100, 0, 20, 200, true)
var hit = world.raycast(0, 50, 200, 50)
if hit != none {
    print(hit.distance)
}
```

`raycast(startX,startY,endX,endY)` returns the nearest intersecting body along a finite segment, with `body`, `x`, `y`, and `distance` fields, or `none`. It handles rectangles and circles and reports zero distance when starting inside a body.

Circle-versus-rectangle collision detection now tests the actual circle rather than only its bounding rectangle. Collision response is still the inherited simplified static-body solver; it is not a full rigid-body simulation. Dynamic-body collision resolution is not implemented.

All 154 inherited checks and three new physics scenarios passed in Node.js 22.16.0, including the actual local relay test. Browser and desktop rendering remain unverified. Pending: nested GUI layouts, scene transitions, task cancellation, automatic reconnect, full physics and native installers. This is an RC1 preview, not a production release.

The Beta 1 SDK omitted the separately packaged VS Code VSIX present in Alpha 1; this archive restores that existing extension (not a new extension build).

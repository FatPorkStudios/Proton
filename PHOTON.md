# Proton 0.7 Photon — Alpha 1

This build includes Quark's final planned tooling additions and the first Photon game APIs. It is a preview, not a certified stable release.

## Quark navigation
The language server and VS Code extension support hover and go-to-definition for unique top-level declarations in the current document. These are lexical lookups, not scope-aware or cross-file resolution. Existing debugging, completion, formatting, profiling and diagnostics remain available.

## Photon game APIs
- `world.tilemap(rows, size, palette)` creates a rectangular grid of colored tiles. `rows` is a list of lists, `size` is a positive pixel size, and `palette` maps tile IDs to colors. IDs absent from the palette are not drawn. Initial grid limit: 128 rows and 128 columns. Tilemaps have `x`, `y`, `visible`, `tileAt(column,row)` and `remove()`.
- `world.particle(x,y,vx,vy,life,radius,color)` creates a moving circular particle. Velocity is pixels/second, lifetime is seconds. Up to 512 live particles per world. No gravity or collision yet.
- `world.clearScene()` removes all sprites, tilemaps and particles from the world; it does not reset callbacks or camera.
- Canvas `clear` now fills the full canvas independent of the current transform.

See `examples/photon.ptn` for a runnable interactive sample. Use A/D to move and Space to create particles.

## Verification
All 141 inherited checks and eight new checks passed under Node 22. Browser navigation was blocked by the environment (ERR_BLOCKED_BY_ADMINISTRATOR), so rendering, VS Code activation and actual browser debugging remain unverified. Tilemaps do not automatically collide, scene management is only a clear operation, and multiplayer, advanced physics, UI layouts, audio mixing and desktop packaging remain pending.

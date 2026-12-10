# Proton 0.5 — Consolidation preview

This is an incremental compatibility and backlog update to Orbit RC1 Preview, not a completed 1.0 or a final release of earlier versions. Node.js 22 is recommended for CLI tools. Open Proton.html in a browser for the offline playground.

## Ion
- Explicit `list<T>` and `map<K,V>` constraints now apply to ordinary indexed assignment and list add/insert, including through aliases. Constraints attach to the collection object and are not removed when an alias is reassigned. This is runtime validation, not a complete static type system.
- Map comprehensions: `var squares = {n: n*n for n in 1..10 if n%2 == 0}`.
- Generic collection type declarations work immediately before `=` without whitespace.
- Struct copies now track visited structs to avoid recursion through cyclic struct fields. Reference-valued fields remain shared.

## Fusion
- `world.camera.x` / `.y` offset sprite rendering. Collision coordinates stay in world space; custom draw callbacks use screen space.
- Sprite animation advances using actual frame delta, not a fixed 60 Hz assumption.
- `input.pressed(key)` and `input.released(key)` report transitions between sampled frames.
- Canvas: `gradientRect(x,y,w,h,color1,color2)`, `path([[x,y],...],color,closed,width)`, `save()`, `restore()`, `translate(x,y)`, `rotate(radians)`, `scale(x,y)`.
- Animation: `easeIn(t)`, `easeOut(t)`, `smooth(t)` for t in [0,1].
- UI controls support `label.bindText(() => "Score: {score}")`. Evaluated every UI frame, not dependency-tracked. Keep callbacks free of side effects.

## Plasma
- `collection.update(query, changes)` returns number of matching records updated. Operations on handles for the same collection serialize within a single VM. This is not a cross-tab transaction or an IndexedDB migration.

## Orbit
- Persistent REPL: `node proton-cli.mjs repl`, with `:quit` to exit. One complete snippet per input line; runtime errors do not roll back mutations. Long-lived tasks can prevent a snippet from finishing.
- Project bundle: `node proton-cli.mjs bundle game.ptproj` now includes package archives.
- Import into a NEW directory: `node proton-cli.mjs import game.ptproj restored-game`. Validates paths, source, assets and package resolution; reconstructs lockfile from included packages. Legacy bundles with external dependencies may need rebundling.
- ZIP export: `node proton-cli.mjs zip game.zip`. Contains editable project bundle plus instructions. Extract the ZIP before importing the .ptproj.
- Bundles are untrusted source code. Review before executing; integrity checks are not publisher authentication.

## Verification
All 100 previous test cases and 13 new consolidation tests passed under Node 22. Browser scripts passed syntax checks. Actual DOM rendering, audio and controller hardware have not been tested live. New drawing operations were tested through simulated host commands, not pixel comparisons.

## Still outstanding
Ion: custom generics, abstract classes, named arguments, true int64/bigint, custom exception subclasses, full null safety and static enforcement; struct reference fields retain reference semantics.
Fusion: tilemaps, scenes, particles, improved physics, advanced GUI layouts, audio mixing, tween sequencing, live input testing.
Plasma: reliable cancellation, multiplayer relay and rooms, reconnection, cross-context database transactions.
Orbit: hosted registry, remote publishing, browser package management, full file explorer, browser project import and ZIP export, native CLI filesystem API, native executables.
Release: cross-platform and live-browser testing, security review, comprehensive documentation.

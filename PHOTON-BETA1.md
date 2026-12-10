# Photon 0.7 Beta 1 Preview

## New APIs

- `tilemap.collides(sprite, solidIds)` checks an AABB against tiles. Default solid IDs: `[1]`. Movement and resolution remain application-controlled.
- `body.onCollision(other) { ... }` fires on overlap with a fixed body during a physics step. `body.friction` (0–1) damps horizontal velocity on contact. Existing simplified AABB solver remains; circles are still represented by bounds for collisions.
- `ui.Slider(min,max,value)` emits numeric changes; `ui.Dropdown(["A","B"])` emits strings. Add each control to a window as usual.
- `audio.volume(0.5)` sets master volume for audio assets, and `audio.play(asset, volume, loop)` supports looping. Synthesized tones are not affected by master volume.

## Local multiplayer

Install Python 3 and `websockets` >=14 (`python -m pip install 'websockets>=14'`). Run `python relay.py` from SDK. This listens on loopback only, port 8765. Enable network permission in the editor or embedding host.

```proton
requires network
import multiplayer
var session = multiplayer.Session("ws://127.0.0.1:8765")
var id = session.join("demo")
print(id)
session.broadcast("hello")
var message = session.receive()
print(message["data"])
session.close()
```

Run two clients in the same room. Messages go to other clients only; no history, authentication, automatic reconnect, authoritative game state, or public hosting. `receive()` waits for a message or disconnect. Server is a local development relay, not production infrastructure.

## Desktop wrapper

Export an HTML app from the editor or use the existing CLI build command. Copy that exported file to `desktop/app.html`, enter `desktop`, run `npm install` then `npm start`. Requires Node/npm and internet for Electron installation. The provided wrapper disables Node integration and denies navigation and permission requests. It is source scaffolding, not a native installer or executable. Pin and audit Electron before distribution. Desktop runtime not tested here.

## Verification and scope

149 inherited checks plus four new runtime scenarios and one real local WebSocket relay scenario passed (154 total). Browser bundle and desktop main script passed syntax validation. Browser rendering and desktop behavior remain unverified. Full physics, raycasts, scene transitions, nested GUI layouts, scroll panels, reliable cancellation, automatic reconnect and native application packaging remain pending. This is a Beta 1 preview, not a complete Beta 1 milestone.

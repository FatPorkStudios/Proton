# Proton RC3 standard library — compact index

This index identifies implemented APIs; advanced modules remain experimental. Historical guides provide more examples but may describe older limitations. Native functions generally wait for completion, even without explicit await.

| Module | Main APIs / purpose |
|---|---|
| math | PI, E, sqrt, sin, cos, tan, floor, ceil, pow, abs, min, max |
| random | float, int (inclusive bounds), choice |
| time | now, sleep, after, every; timer pause/resume/cancel |
| json | parse, stringify |
| graphics | Window(width,height,title), update/draw/run/close; canvas clear, rect, circle, line, text, image, gradientRect, path, save/restore, translate/rotate/scale |
| game | World, sprite, tilemap, particle, camera, scene/switchScene, clearScene, update/draw/run; key input |
| ui | Window, Label, Button, TextField, Slider, Dropdown; add/show/close, onClick/onChange, bindText |
| physics | World(gx,gy), rectangle, circle, step, raycast; basic collisions and onCollision |
| input | key, pressed, released, mouseX/Y, mouseDown, axis, button |
| audio | play, tone, stop, volume |
| storage | get/set/remove; explicit storage capability required |
| fs | read imported asset, write via approved host downloads; not unrestricted filesystem |
| db | open, collection, insert/find/update/remove; storage grant required |
| turtle | start, forward, turn, color, penUp, penDown |
| vector | vec2, length |
| color | rgb |
| animation | lerp and easing helpers |
| http | get/post/put/patch/delete/request; network permission required |
| net | WebSocket client; connect/send/receive/close |
| multiplayer | Session, join/broadcast/receive/close; compatible relay required |
| task | all; cooperative task handles |
| url | parse/encode/decode |
| regex | matches/replace |
| date | now/format |
| js | call explicitly registered host functions, with interop permission |

For graphical signatures see FUSION.md, PHOTON-BETA1.md and PHOTON-RC1.md; networking and tasks see PLASMA.md; packages see ORBIT-RC1.md and NEUTRON-RC1.md. Dynamic circle resolution, advanced layouts, cancellation and reconnect are incomplete. Graphics depend on a host, and the registry and relay are development services, not production infrastructure.

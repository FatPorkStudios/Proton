# Proton 0.4 Plasma — RC1 preview

This is a partial implementation of the Plasma roadmap, built on Fusion Beta 2. Open Proton.html directly for the offline editor. Network requests need an explicit Allow network checkbox and a server that permits browser CORS. Use trusted programs only; the worker sandbox is not a fully audited security boundary.

## Async tasks
```proton
import time
async func work() {
    await time.sleep(0.1)
    return 42
}
var t = work()
print(await t)
var other = spawn {
    return 7
}
print(await other)
```
Ordinary functions and native library calls still implicitly wait, preserving older programs. Async functions and spawn return task maps with running, finished, result, error and cancel(). Cancellation marks the result cancelled; it does not interrupt work already running. Stop in the editor terminates the worker. Tasks cooperate at interpreter await points; there are no parallel threads. `task.all([a,b])` joins tasks. Timers keep the runtime alive until completed/cancelled. `time.sleep` is capped at 60 seconds per call. Long programs retain the existing step limit.

## Timers and reactive variables
```proton
import time
reactive var count = 0
watch count {
    print(count)
}
time.after(0.2) {
    count++
}
```
`time.every(seconds, callback)` returns a timer supporting pause(), resume(), cancel(). `watch` runs on changes to a variable binding, not mutations inside a collection; avoid recursive watchers. Direct UI binding is not implemented.

## Local modules
Create `util.ptn` with `export func double(x) => x*2`. Import it in main using `from "./util" import double`. The standalone Add modules button imports flat filenames; SDK callers can supply nested project-relative paths. Modules are cached, have isolated top-level scopes, and reject cycles and paths outside the project. Export variables, functions, classes, enums or interfaces. No package registry or full project file explorer yet.

## HTTP
```proton
requires network
import http
var response = await http.get("https://example.com")
print(response.status)
```
`get(url, headers, timeout)`, `delete(url, headers, timeout)`, `post/put/patch(url, body, headers, timeout)`, `request(method,url,body,headers,timeout)`. Headers are maps; timeout is seconds. Response: ok, status, body, headers, json(). No cookies, redirects or embedded URL credentials. Response limit 2 MB. Use HTTPS and trusted endpoints. Network permission is host-granted, not granted by the requires statement.

## WebSocket
```proton
import net
var s = net.WebSocket("wss://your-server.example")
await s.connect()
s.send("hello")
print(await s.receive())
s.close()
```
Text only. `onConnect`, `onMessage`, `onDisconnect` accept callbacks; keep a program alive (e.g. a game loop) to receive events. A program that finishes closes its sockets. `receive()` waits for a message or close; do not mix it with onMessage. No relay/server or reconnection protocol is included.

## Database
```proton
import db
var scores = db.open("game").collection("scores")
scores.insert({"name":"Alex", "score":42})
print(scores.find({"name":"Alex"}))
```
Collections support insert, find (optional equality filter), remove. Uses existing namespaced browser localStorage, not IndexedDB or SQL. Storage grant required for db, older Fusion storage behavior unchanged. No cross-tab transaction guarantee.

Other modules: `url.parse/encode/decode`, `regex.matches/replace`, `date.now/format` (ISO). Regex runs in the worker; pathological patterns may require Stop.

## SDK
Use the existing createProton API with additional options `permissions: ["network", "storage"]`, `files: {"util.ptn": "export func double(x) => x*2"}`, `entry: "main.ptn"`. Never grant network automatically to untrusted code. `run(source, {projectFiles, entryFile, maxSteps})` can override source files and entry. Include plasma.mjs alongside the five Fusion modules. HTML export embeds project modules and assets, and prompts for requested network access. Project ZIP export is not implemented.

## Verification and gaps
65 previous regression tests and 15 Plasma tests passed under Node; HTTP, WebSocket, database and graphics tests use simulated hosts/services. Generated browser scripts pass syntax checks. Browser rendering, actual internet requests, browser storage and exported apps have not been end-to-end tested. This is not a fully complete RC1: multiplayer relay, reconnect/sync, IndexedDB, direct UI binding, full capability policy, project explorer/ZIP export, Fusion engine upgrades and remaining Ion type-system features are pending.

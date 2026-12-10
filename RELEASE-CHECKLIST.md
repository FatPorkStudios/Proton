# Proton 1.0 release gates

## Verified in RC3
- [x] Frozen core syntax and core reference review
- [x] Linux Node.js regression suite: 23 scripts
- [x] Local HTTP registry and WebSocket relay integration
- [x] Application scenarios with simulated GUI/storage hosts
- [x] Runtime limits and permission regression tests
- [x] Portable-path and worker lifecycle regression tests
- [x] Offline editor JavaScript syntax validation

## Manual verification before claiming stable support
- [ ] On a real browser, open Proton.html; run `print("Hello")`, input a value, stop an infinite loop, and step through a breakpoint.
- [ ] Run Calculator, Coin Chase and Notes. Exercise rendering, input, storage across sessions, and exported HTML applications. Verify denial of storage/network permissions.
- [ ] Open a multi-file project, save it, import it, and run from a non-main module selection. Check export preserves entry and assets.
- [ ] Repeat in Chrome, Firefox and Safari on applicable operating systems. Record versions and results.
- [ ] On Windows and macOS with Node.js 22+, run `node verify.mjs` (Python and websockets also required for the relay test). Record failures and fixes.
- [ ] Install the bundled VSIX in VS Code, check diagnostics, completion and formatting. Launch the Electron template using trusted content.
- [ ] Complete independent security review of interpreter, worker, host bridge, registry, relay, package integrity and resource limits. Treat all code and packages as trusted until then.
- [ ] Owner chooses licensing terms and verifies redistribution rights. Publish only with chosen license and clear support scope.

Nonessential incomplete features (generic classes, full static null safety, reliable cancellation, advanced GUI, native installers, bytecode VM) remain experimental/deferred. A scoped 1.0 can omit them from stable guarantees; it must not imply they are complete.

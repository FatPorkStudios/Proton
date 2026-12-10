# Proton 0.9.0-rc.1 — Equilibrium release candidate preview

## Verified changes
- Beta 2 changes now pass the complete inherited regression suite.
- String interpolation now enforces the same 2,000,000-character limit as string concatenation, closing one previously unguarded path.
- Eight new safety checks cover source size, output limits, storage and database permission denial, interpolation caching correctness and string size limits.
- CLI and language metadata report 0.9.0-rc.1. The browser bundle and VS Code runtime are rebuilt from the same source.

## Reproduce
Use Node.js 22 or later. The live relay check also requires Python with websockets. Run `node verify.mjs` (20 test scripts, 206 checks using the inherited counting convention), or `node test-equilibrium-release.mjs` for the eight new checks. See RC1-TESTS.txt and RC1-BENCHMARK.json for this build's actual results. Historical documents and benchmarks are not evidence of current behavior unless retested.

## Candidate stable scope
Console I/O, variables, arithmetic, strings, functions, control flow, lists/maps, basic classes and basic modules are the proposed core for 1.0. Advanced types, graphics, networking, tooling and package services remain experimental until independently verified. No new syntax or bytecode VM in this release.

## Remaining release gates
- Browser smoke test attempted but blocked by administrator policy; see BROWSER-RESULTS.txt. Live rendering, app export, debugging and project editor remain unverified.
- Actual VS Code and Electron installations, Windows and macOS compatibility, comprehensive security audit, and complete application testing remain outstanding.
- Resource limits are partial safeguards, not a complete sandbox or memory quota. Do not run untrusted code in the CLI or deploy the development registry/relay publicly without further hardening.
- Final language/stdlib specification, tutorials and license/public distribution decisions remain outstanding. Earlier guides document some experimental behavior.
- Generic classes, static null safety, task cancellation, automatic reconnection, nested GUI layouts and other deferred features are not release guarantees.

This is an RC1 preview, not a certified 1.0 release.

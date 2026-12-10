# Proton Equilibrium 0.9.0-rc.2 — preview

RC2 keeps the language syntax frozen. It adds a core candidate reference, beginner tutorial, compact standard library index, three complete sample programs and automated application scenarios. It fixes the exported HTML runner's permission selection: storage is no longer granted unconditionally, and storage/network are independently requested when declared in the export manifest. Five tests exercise the exact generated permission expression. The editor continues to grant storage for its own example runs.

## Verification
`node verify.mjs` runs the inherited 20 test scripts plus the application and permission suites. Three application scenarios and five permission selections are new. See RC2-TESTS.txt for actual output. Historical benchmark files are retained, not rerun. GUI and persistence tests exercise simulated host commands; actual browser rendering, storage and export prompts are not verified. Multiplayer and registry integration tests use local services. The VS Code runtime is unchanged from RC1; the extension itself has not been tested in VS Code.

## Proposed 1.0 scope
See SPECIFICATION.md, GETTING-STARTED.md and STANDARD-LIBRARY.md. Core console syntax is the proposed stable subset. This is a reference draft rather than a complete normative grammar. Advanced runtime libraries and features remain experimental. No new syntax, bytecode compiler or public hosted registry is included.

## Release blockers
Live browser, Electron and VS Code testing; Windows/macOS verification; full security audit; final grammar and compatibility policy; licensing and distribution authorization. Do not run untrusted programs or publicly deploy development servers without further security review. Full static null safety, generic classes, complete cancellation and reconnection, nested GUI layouts and native installers are deferred. RC2 is not a certified 1.0 release.

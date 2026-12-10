# Proton 0.9 Equilibrium — Alpha 1

## Scope of the 1.0 candidate freeze
No new syntax is planned for 1.0. Freeze the implemented syntax, not every historical proposal. The candidate stable subset is variables and constants, arithmetic, strings, control flow, functions, lists/maps, classes, basic inheritance, modules, and console I/O. The existing advanced constructs and libraries remain available but experimental until their documented behavior, edge cases and integration tests are verified. This is a proposed release contract, not a certification or a complete formal grammar.

## Changes since Neutron RC1
- Concurrent imports now share a single in-flight module initialization; dependency cycles still fail rather than silently hanging.
- CLI commands with an explicit entry file retain the enclosing project's package mappings and manifest permissions (network still requires the explicit CLI flag).
- Registry publication writes a temporary file before atomically linking the completed archive into place. Duplicate versions are rejected; no incomplete package is listed. Requires a filesystem supporting hard links.
- Invalid non-object package dependencies are rejected.
- Browser module import refreshes the file selector after reading the actual files and does not import main.ptn as a second module. Browser behavior is unverified.
- Version metadata and new project defaults updated to 0.9.0-alpha.1.

## Verify locally
Requires Node.js 22+; relay test additionally requires Python and websockets. Run `node test-equilibrium.mjs` for the ten new checks, `node benchmark.mjs` for the microbenchmarks, or `node verify.mjs` for the full regression suite. `TEST-RESULTS.txt` contains the observed 19-script run (198 checks by the historical counting convention). `BENCHMARK.json` contains one measured benchmark run; it is not a general comparison with native languages. No bytecode VM is included.

## Release gates
- [x] All inherited regression scripts pass under Node.js 22 on Linux.
- [x] New regression tests cover concurrent module loading, cycle detection, manifest/package validation, CLI explicit entry, network denial, execution limits, and concurrent registry publication.
- [x] Baseline microbenchmarks recorded.
- [ ] Browser console, debugger, canvas, UI, asset handling and exported app end-to-end tests. Browser navigation was blocked by administrator policy in the current environment.
- [ ] VS Code extension and Electron integration tests on actual installations.
- [ ] Windows/macOS/Linux runtime compatibility checks.
- [ ] Comprehensive sandbox/security audit; the current registry/relay are local development services, not production-hardened infrastructure.
- [ ] Large end-to-end example programs and full specification/stdlib consistency review.
- [ ] Final 1.0 release notes, license and public distribution decisions.

## Deferred / unresolved
Generic classes, explicit generic arguments, complete static null safety, browser package installation, cross-file semantic analysis, robust task cancellation, automatic reconnection, nested GUI layouts and native installers remain unresolved. They should either be fixed and tested or explicitly excluded from the 1.0 stable contract. Existing examples and historical documentation may describe experimental behavior. Do not advertise 1.0 until the gates above are satisfied. Bytecode execution is optional, pending benchmark-driven evaluation.

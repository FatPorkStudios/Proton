# Equilibrium RC3 — 0.9.0-rc.3

Final planned Equilibrium engineering candidate. The core syntax remains frozen. This release does not claim production or security certification.

## Changes
- Worker startup and initial message failures now resolve to structured errors and release acquired worker resources. Worker message decoding failures terminate the active execution. Cleanup exceptions no longer prevent a run from resolving.
- Project paths now reject Windows reserved device names, forbidden punctuation, control characters, and trailing periods or spaces. Import rejects case-insensitive duplicate destination names before creating the destination directory. Browser source-name validation also rejects common reserved device names and trailing spaces/periods.
- Updated CLI and language metadata to 0.9.0-rc.3, rebuilt the offline editor and application runner, and reviewed the core reference.

## Verification
`node verify.mjs`: 23/23 scripts passed under Node.js 22.16.0 on Linux. This includes the 22 inherited scripts and new portable-path, worker lifecycle and import collision checks. Graphical tests simulate the host; registry and relay tests use local network connections. Generated browser scripts passed Node syntax checks. See RC3-TESTS.txt for raw output.

## Release decision
Equilibrium development is concluded at candidate scope, not certified final. Stable-core designation is proposed, not a guarantee for experimental features. Browser navigation was previously blocked in this environment; live browser/VS Code/Electron and Windows/macOS testing are still outstanding, as is a comprehensive security audit. Do not run untrusted Proton programs or expose the development registry/relay publicly. The language specification is a core reference, not a complete formal grammar. The bytecode VM and other incomplete advanced features are deferred. No open-source license is assigned without the owner's decision.

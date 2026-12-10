# Proton 1.0.0 — first release distribution

Built from Equilibrium RC3 with frozen core syntax, refreshed release metadata, regenerated offline editor and application runner, and refreshed regression verification. No new language syntax or runtime features were added.

## Scope
The core reference covers variables, expressions, functions, control flow, collections and runtime type annotations. The distribution includes the existing object system, graphical libraries, networking, reactive features, CLI, Nucleus, debugger, profiler, language server and editor extension. Advanced subsystems remain experimental, especially the registry and networking services. Only run trusted code and packages.

## Verification
All 23 test scripts passed under Node.js 22.16.0 on Linux. Generated editor and worker JavaScript passed syntax checks. This does not establish live browser, Windows, macOS, Electron, VS Code or security certification. See RELEASE-TESTS.txt and RELEASE-CHECKLIST.md. Public deployment is not performed by this release build.

## Deferred
Generic classes, explicit generic type arguments, complete static null safety, reliable task cancellation, automatic reconnection, nested GUI layouts, native installers, browser package installation and a bytecode VM. The complete formal grammar and independent security review remain outstanding.

## Licensing
No license selected on the owner's behalf. The owner must approve licensing and public distribution.

# Proton 1.4 Beta 2 — PVM 2 preview

See [PVM2.md](PVM2.md) for the structured statement VM, compatibility modes, measured benchmarks and limitations. Includes all Beta 1 systems features.

# Proton 1.4 Beta 1 — Systems runtime preview

See [RUNTIME-BETA1.md](RUNTIME-BETA1.md) for cooperative scheduling, cancellation, telemetry, process cleanup and service examples. This cumulative SDK retains Alpha 3 package and permission features. Native system APIs require the Node.js host.

# Proton 1.4 Alpha 2 — Systems preview

Includes Alpha 1 process supervision and Alpha 2 system APIs. Read SYSTEMS.md for setup, permissions, limitations and examples. Use the native systems CLI with Node.js 22+. Browser and desktop compatibility tools do not expose these native APIs.

# Proton 1.3.0 UI preview
See UI-LAYOUT.md for new nested UI and controls.

# Proton 1.2.5
New UI placement and controls: see UI-PLACEMENT.md.

# Proton 1.2 — Window lifecycle update

`ui.Window.close()`, `graphics.Window.close()` and `atom.Scene.close()` now remove the active preview window, clear queued input and detach window-specific listeners. They do not close Studio or the browser tab. Code following show()/run() continues. Closing twice is safe; closing a UI before show() prevents it from opening. The preview remains a single-window surface.

Desktop archives are build kits requiring Node.js and Electron installation, not precompiled binaries.

# Isotope 1.1.1 development build
See ISOTOPE-NEXT.md for current features, limitations and verification.

# Proton 1.0.0

First numbered release distribution of Proton, a beginner-friendly programming language. Intended for early adopters running trusted programs; not a security-certified or production-ready runtime.

Open `Proton.html` for the offline editor. For integration use `plugin.mjs` and the SDK; for console execution use Node.js 22+ and `node proton-cli.mjs run main.ptn`. Run `node verify.mjs` to reproduce the regression suite (Python and websockets are required for the relay test).

Read GETTING-STARTED.md, SPECIFICATION.md, STANDARD-LIBRARY.md and RELEASE-1.0.md first. Historical version guides are retained for reference and may contain outdated instructions.

Licensing is pending the project owner's decision; no open-source license is asserted. Review redistribution rights before public publication.

## Isotope 1.1
See ISOTOPE.md for implemented features and limits.

## Systems Alpha 3
See [SECURITY-ALPHA3.md](SECURITY-ALPHA3.md) for the new native package host, permission manifests and persistent data.

## 1.4 RC2
See [SYSTEMS-RC2.md](SYSTEMS-RC2.md) for hardening changes and verification limits.

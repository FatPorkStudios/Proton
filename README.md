# Proton

A beginner-friendly programming language and experimental application runtime by CodeAbode. Proton is designed for learning, scripting, games and desktop applications, with ProtOS as a longer-term goal.

**Development preview: 1.5 Alpha 1.** The core runtime is based on 1.4 RC2; the Tk native host is experimental. Not production-ready.

## Hello, Proton

```proton
func square(x: int) -> int {
    return x * x
}

for i in 1..5 {
    print(square(i))
}
```

Save this as `hello.ptn` and run it with Node.js 22 or newer:

```sh
node proton-cli.mjs run hello.ptn
```

Or open `Proton.html` in a browser for the bundled offline editor.

## Features

- Optional static types, functions, classes and modules.
- Hybrid PVM 2 statement/expression bytecode engine with AST fallback.
- Fusion 2D graphics, experimental Atom 3D and nested UI layouts.
- Native application supervision, IPC and permission-gated private storage.
- Experimental Electron-free Tk graphical host.

## Native UI preview

Install Node.js 22+ and Python 3 with Tkinter. On Debian: `sudo apt install python3-tk`.

```sh
node native/run.mjs native/examples/hello.ptn
```

See [native host documentation](NATIVE-ALPHA1.md) for supported controls and limitations. The Tk host does not yet support Fusion, Atom, native systems grants or multiple windows within one runtime.

## Development

```sh
python3 -m pip install -r requirements-dev.txt
node verify.mjs
python3 build.py
```

The relay test expects `python` on PATH. The GUI smoke test requires a display; on Linux with Xvfb installed:

```sh
xvfb-run -a node native/run.mjs native/examples/hello.ptn --self-test
```

## Documentation

| Topic | Guide |
|---|---|
| Getting started | [GETTING-STARTED.md](GETTING-STARTED.md) |
| Language reference | [LANGUAGE.md](LANGUAGE.md) |
| Specification | [SPECIFICATION.md](SPECIFICATION.md) |
| Standard library | [STANDARD-LIBRARY.md](STANDARD-LIBRARY.md) |
| Bytecode engine | [PVM2.md](PVM2.md) |
| UI layouts | [UI-LAYOUT.md](UI-LAYOUT.md) |
| Native system APIs | [SYSTEMS.md](SYSTEMS.md) |
| Application permissions | [SECURITY-ALPHA3.md](SECURITY-ALPHA3.md) |
| Native UI | [NATIVE-ALPHA1.md](NATIVE-ALPHA1.md) |
| Earlier releases | [RELEASE-HISTORY-NOTES.md](RELEASE-HISTORY-NOTES.md) |

Historical guides and bundled integrations may describe older versions. See [roadmap](ROADMAP.md) and [contribution guidelines](CONTRIBUTING.md).

## Security and licensing

Run trusted code only. Application-level permissions are not a hardened OS sandbox. See [SECURITY.md](SECURITY.md).

No open-source license has been selected. Publication does not grant permission to redistribute or modify the project. Review ownership and third-party redistribution rights before public release.

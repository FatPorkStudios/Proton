# Orbit 0.5 Alpha 2 — developer preview

This build starts Orbit on the Plasma RC1 interpreter. It is not a completed Plasma final or an Orbit release candidate.

## CLI (Node.js 22+)

Extract the SDK. In an empty project directory, use absolute paths to the extracted SDK tools:

```sh
node /path/to/sdk/nucleus.mjs init my-game
node /path/to/sdk/proton-cli.mjs run
node /path/to/sdk/proton-cli.mjs check
node /path/to/sdk/proton-cli.mjs test
```

Edit `main.ptn` with any text editor. `check` checks syntax, not static types; `test` runs entry-file test declarations. Explicit file runs use the current directory as project root, without package resolution. CLI execution is for trusted programs and has no graphical or network host. No dependencies to install.

## Local packages

Create another project using `nucleus init mathkit`. Set its `main.ptn` to:

```proton
export func twice(x) => x * 2
```

From that library directory run `node /path/to/sdk/nucleus.mjs pack mathkit.ptpkg`. From the application directory run `node /path/to/sdk/nucleus.mjs install /path/to/mathkit.ptpkg`. Then in the application:

```proton
import mathkit
print(mathkit.twice(21))
from "mathkit" import twice
print(twice(10))
```

`nucleus list` lists installed dependencies; `nucleus remove mathkit` removes one. Packages are JSON source archives, not executable installers. Dependencies are pinned to exact versions and checked against SHA-256 lockfile digests on project load. Digests detect changes relative to the lockfile, not publisher authenticity. Only local packages with no transitive dependencies are supported. Do not install untrusted packages. Package aliases are resolved in the Node CLI only; the browser editor remains a Plasma-compatible runtime preview without package-management UI.

## Manifest

`proton.json` contains name, version, proton, entry, permissions and dependencies. Permissions are validated metadata in this preview; the CLI deliberately grants none. The browser integration continues using its existing explicit host permission options.

## Status

80 previous runtime tests and 9 Orbit checks passed under Node. Browser features remain unverified in a live browser. Plasma cancellation, relay server, advanced graphics, full browser project explorer, native app packaging, registry, transitive dependency resolution, REPL and host interoperability remain pending. Package changes are not transactional. Do not use this preview for hostile code or production workloads.

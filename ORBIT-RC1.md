# Proton Orbit 0.5 RC1 preview

This build extends Alpha 2. Node.js 22+ is required for command-line tools; the standalone HTML editor requires a modern browser. No npm dependencies are needed.

## Projects and packages

In an empty project directory, run `node /path/to/sdk/nucleus.mjs init my-app`. Edit main.ptn. Run `node /path/to/sdk/proton-cli.mjs run` from the project directory.

Set the NUCLEUS_REGISTRY environment variable to an absolute directory shared by your local projects (defaults to ./registry). In a library project, set the version in proton.json and export functions from main.ptn. `nucleus.mjs publish` writes a versioned .ptpkg to that directory. In your app, run `nucleus.mjs install mathkit '^1.0.0'` (use the actual package name). `search`, `update`, `list`, `remove`, `pack` and local file installation are also supported. Exact versions, caret, tilde and wildcard constraints are supported. The resolver backtracks on conflicts and uses one version per package name. Transitive packages are recorded in nucleus.lock with SHA-256 checksums. Integrity is not publisher authentication. Updates select the highest compatible versions; installation is not transactional. Do not run untrusted packages. There is no public hosted registry or signing infrastructure.

## CLI and distribution

- `node proton-cli.mjs run` / `check` / `test`: execute, parse, or test the current project.
- `node proton-cli.mjs run --network`: explicitly permit network access only when the manifest also declares network. This is for trusted code; Node networking is not a security sandbox.
- `node proton-cli.mjs repl`: execute independent single-line snippets; state does not persist. `:quit` exits.
- `node proton-cli.mjs build app.html`: create a standalone HTML runner with installed package sources, entry point, and assets under assets/. Open it in a modern browser and press Start.
- `node proton-cli.mjs bundle project.ptproj`: export a JSON project snapshot with manifest, resolved sources, aliases and embedded assets. Import/edit support is not included yet.

Build and bundle intentionally omit arbitrary non-source files outside assets/. Asset limit: 20 MB. Graphical execution remains browser-only. CLI builds have been checked for correct embedded payload, not exercised in a live browser.

## Trusted host interoperability

```js
import {run} from './proton.mjs';
const result = await run('import js\nprint(js.call("double", 5))', {
  permissions: ['interop'],
  bindings: {double: n => n * 2}
});
```

Only explicitly registered host functions can be called; no arbitrary evaluation. Values are copied between Proton maps/lists and plain JavaScript objects/arrays. Unsupported values are rejected. This API is available for direct runtime embedding, not registered automatically in the worker or standalone editor. Host functions are trusted code and must perform their own validation. Do not register sensitive functions for untrusted programs.

## Verification and outstanding work

100 automated tests passed under Node 22 (89 existing plus 11 new). Browser script syntax was checked. Browser package manager, full project explorer/import, persistent REPL, native CLI files, hosted registry, atomic package transactions, package signatures, full semver syntax, native binaries, ZIP project export, browser end-to-end testing, cross-platform testing and security review are unfinished. Earlier Ion, Fusion and Plasma limitations remain. This is a release candidate preview, not a production-ready or security-certified final release.

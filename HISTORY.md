# Proton Equilibrium 0.9 RC1 Preview

Read [EQUILIBRIUM-RC1.md](EQUILIBRIUM-RC1.md) first. Open Proton.html, or run `node proton-cli.mjs version`. Older sections below are historical.

# Proton 0.8 Neutron Alpha 2

Start with [NEUTRON.md](NEUTRON.md) for new features, tested behavior and limitations. Open `Proton.html` in a browser or use the Node.js CLI. Earlier documentation below is historical.

# Proton 0.7 Photon Alpha 1

See [PHOTON.md](PHOTON.md) for new features and verification limitations.

# Proton 0.4 Plasma RC1 preview

See [PLASMA.md](PLASMA.md) for new language features, integration, permissions and limitations. The existing Fusion and Ion documentation follows.

# Proton 0.3 Fusion Beta 2 — SDK

Proton is a beginner-friendly scripting language with Java-style blocks and Python-style readability. This package contains a working prototype, not the complete proposed 1.0 language.

## Quick start

Extract the archive. Serve this folder over HTTP (opening index.html as a file will not work reliably because module workers require HTTP):

```sh
python3 -m http.server 8000
```

Open http://localhost:8000. On Windows, `py -m http.server 8000` also works. No npm dependencies or build step are needed. For EdgeOne or another static host, upload the entire folder preserving paths. Ensure `.mjs` files are served with a JavaScript MIME type and workers are permitted by your CSP.

## Plug into your editor

Copy `proton.mjs`, `worker.mjs`, and `plugin.mjs` into a folder such as `languages/proton/`. Keep them together. Import from your existing JavaScript module:

```js
import { createProton } from './languages/proton/plugin.mjs';

const proton = createProton({
  onOutput: text => console.log(text),
  onInput: async question => window.prompt(question) ?? '',
  onDone: result => {
    if (!result.ok) console.error(result.error);
  }
});

// Connect to your editor's Run button:
await proton.run('print("Hello from Proton!")');
// Connect to Stop button: proton.stop();
```

Replace console.log with your console widget, window.prompt with your input dialog, and source text with your editor's current value. Use textContent rather than innerHTML for output. Register Proton as language ID `proton`, extension `.ptn`. No particular existing editor API is assumed.

`createProton(options)` returns `{run, stop}`. `run(source, {maxSteps:100000})` returns a Promise resolving to `{ok,output,steps,error?}`. Stop terminates the current worker and resolves the pending run with an error. Starting a run stops the previous one. Input callbacks can return a promise. The worker is fresh for each run; variables do not persist between runs.

For Node.js or trusted direct execution:

```js
import { run, tokenize, parse } from './proton.mjs';
const result = await run('print(2 + 2)', {onOutput: console.log});
```

The lexer and parser can also be used for editor diagnostics. `parse` throws on syntax errors. Runtime errors contain line and column (some built-in errors currently report 1:1). This engine does not use eval or expose browser objects to Proton. Step and call-depth limits help prevent runaway code; it is not a hardened sandbox against arbitrary hostile workloads. For public execution, add source-size, memory/output, and wall-clock limits. Do not run untrusted programs directly on your UI thread.

## Files

- `proton.mjs`: tokenizer, parser, AST interpreter, runtime, built-ins.
- `worker.mjs`: worker message bridge for console and asynchronous input.
- `plugin.mjs`: editor integration and cancellation API.
- `index.html`: standalone playground with samples and console input.
- `LANGUAGE.md`: beginner guide and current syntax reference.
- `examples/`: sample `.ptn` programs.
- `test.mjs`: Node regression tests; run `node test.mjs`.
- `language.json`: editor metadata and highlighting keywords (adapt to your editor).

## Implementation status

Working: variables, constants, basic runtime types, inferred types, arithmetic, interpolation, lists/maps, ranges, conditions, loops, functions/default parameters, classes/basic inheritance/private members, built-in modules, input/output, diagnostics and execution limits.

Not yet implemented: interfaces, structs, enums, match, exception catching, async language syntax, custom imports, lambdas, named arguments, slicing, pipelines, guard/defer, graphics/game/UI/files/network APIs, full static type analysis, or automatic main invocation. Generic collection annotations are checked on declaration and whole-variable assignment, not on every mutation. Numeric values use JavaScript numbers; integer/float distinction is based on value. Class inheritance and access rules are basic. Strings interpolate simple brace-delimited expressions; nested braces are not supported. Browser UI has not been end-to-end tested here; Node runtime tests are included.

## Ion preview
Open `Proton.html` directly for the offline standalone editor. Run `node test.mjs` and `node test-ion.mjs` for regression and new-feature tests. See LANGUAGE.md for implemented features and limitations.

## Ion RC1
Run `node test.mjs`, `node test-ion.mjs`, and `node test-final.mjs` for regression tests. API unchanged; direct `run` accepts `testMode: true`. See the final section of LANGUAGE.md for additions and limitations. The standalone HTML embeds the same runtime.

## Fusion upgrade
See [FUSION.md](FUSION.md) for graphics, games, GUI, physics, storage, assets and export. This takes precedence over older integration instructions.

## Orbit preview
See [ORBIT.md](ORBIT.md) for the current CLI, local Nucleus package manager and limitations. Older sections describe historical releases.

## Orbit RC1 preview
Read [ORBIT-RC1.md](ORBIT-RC1.md) for the latest commands and limitations. Earlier guides describe previous versions.

## Consolidation update
See [CONSOLIDATION.md](CONSOLIDATION.md) for the new APIs, CLI project import/ZIP export, verification and remaining backlog. Run `node test-consolidation.mjs` for the additional tests.


## Quark Alpha 1
See [QUARK.md](QUARK.md) for the developer tools and limitations.

## Quark Alpha 4
See QUARK.md for browser debugging, semantic diagnostics and the stdio language server.

## 0.6 RC1 preview
See QUARK.md for current features and limitations. The `vscode/` directory contains the local editor extension. The separate VSIX can be installed from VS Code's Extensions menu. Run all automated suites with `for f in test*.mjs; do node "$f" || break; done` in this directory. Browser smoke testing requires Python Playwright and Chromium and was blocked in the build environment. No new language syntax.

See [Photon Beta 1 preview](PHOTON-BETA1.md) for new APIs, relay and desktop instructions.

See [Photon RC1 preview](PHOTON-RC1.md) for raycasting and updated limitations.

## Alpha 2
See [NEUTRON-ALPHA2.md](NEUTRON-ALPHA2.md) for new syntax and limitations.

## Neutron RC1 Preview
See [NEUTRON-RC1.md](NEUTRON-RC1.md) for current registry, project tools and limitations.

## Equilibrium 0.9 Alpha 1
See [EQUILIBRIUM.md](EQUILIBRIUM.md) for current changes, proposed feature freeze, verification instructions and remaining release gates. This is an experimental stabilization build. Historical guides remain included for reference.

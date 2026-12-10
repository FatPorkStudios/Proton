# Proton 0.6 Quark Alpha 1

Node.js 22+ for CLI; open Proton.html for the offline editor. No new language syntax. All previous SDK APIs remain available.

## Developer tools

- `node proton-cli.mjs debug main.ptn`: pauses before each statement. Commands: `step`, `continue`, `break 12`, `locals`, `quit`. Breakpoints are line numbers, not file-specific; stepping is into statements only. Concurrent tasks may interleave. Locals are display strings, not mutable objects.
- `node proton-cli.mjs format main.ptn`: prints reformatted source without modifying the file. Conservative brace indentation, deliberately leaves multiline strings and block comments untouched.
- `node proton-cli.mjs lint main.ptn`: syntax checks and basic unreachable-code warnings. Not a full semantic checker.
- `node proton-cli.mjs profile main.ptn`: prints wall-clock elapsed milliseconds and per-line statement execution counts. Includes time waiting for input and asynchronous operations; not a CPU profiler. Counts aggregate across modules by line number.
- Runtime errors include Proton function frames when errors propagate through user functions.
- Editor buttons: Format, Check / lint, Profile. Browser debugger is not yet implemented.

## Embedding

Import `format`, `lint`, `diagnostics`, `complete`, `profile` from `quark.mjs`. Completion returns a basic keyword and identifier list, not scope-aware suggestions. `run(source,{profile:true,onStatement: async info => {...}})` provides statement hooks, with line, column, kind, and display-only locals. `createProton().run(source,{profile:true})` returns profile data from the worker.

## Status

113 inherited runtime checks and 10 new Quark assertions/groups passed in Node 22. Browser JavaScript syntax checked, not live-browser tested. CLI interactive debugging has not been tested end-to-end. No LSP, VS Code extension, bytecode VM or memory profiler yet. Inherited limitations remain. This is Alpha 1, not a release candidate.

## Alpha 4

Browser editor: enter comma-separated breakpoint line numbers, click Debug, then Step or Continue. Debug starts paused at the first statement. Locals are read-only string snapshots. Stop terminates the worker. Breakpoints are line-based across all modules; concurrent callbacks may interleave. Suggest lists identifiers matching the prefix at the cursor. Check / lint now includes conservative semantic warnings (unknown names, immutable assignment, argument counts, duplicate variables, and invalid control flow). Warnings may be inaccurate for dynamic code; this is not a full type checker.

SDK: `createProton({onDebug: async snapshot => 'step'})` with `run(source,{debug:true,breakpoints:[3]})`. Return `continue` to run to the next breakpoint. Existing callers need no changes.

Language server: start `node lsp.mjs` using an LSP-capable editor configured for `.ptn` files and stdio transport. Supports full-document sync, published diagnostics, prefix completion, and document formatting. A packaged VS Code client, hover, go-to-definition and cross-file analysis are not yet implemented. No external dependencies.

Validation: all 123 inherited checks plus 13 Alpha 4 assertions passed under Node 22, including simulated worker pause/resume and an actual stdio LSP subprocess. Generated browser scripts syntax-checked; live browser interaction and real editor integration remain unverified.

## Quark RC1 preview

The lexer now matches identifiers and numbers at the current source offset rather than slicing the remaining source for every token. Scope lookup uses an iterative parent walk and one Map lookup per scope. These changes preserve the AST interpreter and do not imply a measured speedup for every program.

The bundled VS Code extension supports syntax highlighting, diagnostics, completions and formatting through Quark's local APIs. Install the provided VSIX or use `code --extensionDevelopmentPath=/absolute/path/to/vscode`. The standalone stdio language server is still available. The extension is not published and was not tested in an actual VS Code host.

Validation: 136 inherited checks and five new lexer/scope regression checks passed with Node 22. Generated browser and extension scripts passed syntax checks. Chromium navigation was blocked by the environment, so browser rendering and interactive debugging are not certified. This is an RC1 preview, not a stable final release. Previous version backlog remains.

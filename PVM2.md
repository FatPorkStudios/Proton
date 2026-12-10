# Proton 1.4.0-beta.2: PVM 2 preview

PVM 2 extends the expression stack VM with cached structured statement instructions. The default execution engine now compiles blocks on first use and reuses them, including function bodies, variable declarations, local/name assignments, branches, while loops, for/repeat loops, return, break and continue. Pure supported expressions execute synchronously inside the block dispatcher; complex expressions and unsupported statements retain the AST compatibility path. Repeat loops no longer allocate an array proportional to the count. Scope, type validation, watchers, call depth, cancellation checkpoints and instruction budgets are retained. Debugging and profiling use the AST engine. A block containing defer uses AST execution to preserve deferred cleanup semantics.

## Run

Requires Node.js 22+. From the SDK directory:

```
node proton-cli.mjs run examples/pvm2-demo.ptn --vm-stats
node proton-cli.mjs run examples/pvm2-demo.ptn --pvm1
node proton-cli.mjs run examples/pvm2-demo.ptn --ast
node test-pvm2.mjs
node verify.mjs
node benchmark-pvm2.mjs
```

`--pvm1` uses the previous expression-only acceleration strategy; `--ast` disables both VM paths. `--vm-stats` reports compiled unique blocks, block executions and whole-block AST fallback counts (not every AST statement or expression). In JS `run(source,{engine:'pvm1'})` selects the old strategy, and `vmStats:true` requests counters on success. The native systems host uses the default engine. The rebuilt standalone browser editor embeds the new runtime; native system modules still require Node. No new language syntax is required.

## Measurements

See PVM2-BENCHMARK.json for local medians, in milliseconds, including parsing and setup. Each mode ran 20 measured repetitions after 10 warmups, rotating order. These are small Linux x64 Node 22.16.0 benchmarks, not general application performance guarantees. All three modes returned identical outputs and step counts on the measured cases.

## Limits

This is a hybrid VM, not a complete standalone bytecode compiler: instructions retain AST references, nested blocks dispatch recursively, calls still use the existing call machinery, and complex expressions, class declarations, imports, exceptions, async constructs and property/index assignments may use AST execution. No serialized bytecode, JIT, register allocation or native machine code. Async ordering can differ at microtask granularity; no exhaustive concurrency or long-running stability verification. Existing application-level permissions are not an OS security sandbox. Studio and Academy packages, native graphical host, ProtOS and VS Code extension have not been updated. Browser bundle syntax is checked but browser rendering is not tested for this release.

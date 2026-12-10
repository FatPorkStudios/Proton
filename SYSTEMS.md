# Proton 1.4 Alpha 2 — Systems preview (includes Alpha 1)

This SDK extends Proton 1.3.0. The systems APIs require the native Node.js 22+ host; they are not provided by the browser, Studio Run button, or HTML export. No external npm packages are necessary.

## Alpha 1

- Each launched application uses a separate Node child process and Proton interpreter. The supervisor can stop a child, wait for completion, report status, and restart failures (0–3 retries).
- A per-attempt deadline and V8 old-space limit protect against some runaway applications. These are not comprehensive OS resource limits.
- In the native host, asynchronous task cancellation uses AsyncLocalStorage to identify the task at interpreter checkpoints and interrupt `time.sleep()` / `task.sleep()`. The task handle includes `cancelled`, `running`, `finished`, `result`, `error` and `cancel()`. Explicitly awaiting a cancelled task throws. Cancellation cannot interrupt all external I/O, and ordinary browser tasks do not have native task context. A supervisor stop forcibly terminates the entire child.

## Alpha 2

The parent process brokers system calls over Node IPC. Permission grants are explicit and denied by default. The new modules expose only the following methods:

| Module | Methods | Permission |
|---|---|---|
| `system` | `info()`, `pid()` | `system` |
| `process` | `self()`, `list()` | `process` |
| `fs` | `list()`, `read(name)`, `write(name,text)` | `fs` |
| `ipc` | `send(id,value)`, `receive(timeoutMs)` | `ipc` |

`system.info()` returns a map with platform, arch, cpus, memoryTotal, memoryFree (bytes), uptime (seconds). IDs are supervisor application IDs, not operating-system PIDs. `process.list()` lists the caller and other apps granted process permission. Messages contain `from` and `value`. Receive returns `none` on timeout, 0–10000 ms. Plain JSON data only, 64 KiB per message, 64 queued messages. IPC recipients must also have the ipc permission; there is no per-peer authorization yet.

Each supervisor instance gets a randomly named data directory under the explicit root, and each app gets its own numbered subdirectory. File names must be simple names (no directory traversal); symlinks are rejected. Text file limit: 1 MB, up to 64 files. Data survives retries within the supervisor session but a newly launched application or supervisor does not automatically recover it. The host's root must be trusted and not modified by other processes; these checks are not an adversarial filesystem sandbox.

## Run a program

From the SDK directory:

```sh
node systems/cli.mjs systems/examples/info.ptn --system --fs --process
```

Only grant permissions a program actually needs. The CLI accepts a single source file. A JS host can pass a `files` map and `entry` to the supervisor for local imports.

## Run a two-application IPC demonstration

```sh
node systems/examples/ipc-demo.mjs
```

## Host API

```js
import {Supervisor} from './systems/supervisor.mjs';
const supervisor = new Supervisor({root: './app-data', timeoutMs: 30000});
supervisor.on('output', (id, text) => console.log(id, text));
const id = supervisor.launch('print("Hello")', {name:'demo', restarts: 1});
console.log(await supervisor.wait(id));
await supervisor.close();
```

Use `stop(id)`, `list()`, `wait(id)` and `close()` to supervise applications. Restart is on failure, not on normal exit or intentional cancellation. Process records are bounded to 256 per supervisor lifetime. The host must be trusted; do not expose the host API to arbitrary remote clients.

## Verification

`node test-systems.mjs` exercises actual child processes on the Linux host. `node verify.mjs` runs the full SDK suite. See SYSTEMS-TESTS.txt.

## Not yet implemented

Full bytecode VM, native GUI, independent graphical windows, OS-level sandboxing, system-wide persistent application identity/storage, full Linux APIs (hardware controls, networking, services, shell commands), comprehensive async cancellation, memory accounting, desktop integration, and bootable ProtOS. This is not a security boundary for hostile code: child processes run with the same OS user, and the underlying runtime is not audited. Use trusted programs only. No root access is needed. The older desktop and VS Code assets in the SDK remain compatibility tools, not systems-enabled builds.

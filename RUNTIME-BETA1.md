# Proton 1.4 Beta 1: Native runtime lifecycle and telemetry

This cumulative SDK builds on Alpha 3. Run with Node.js 22+ on Linux. These are prototype system APIs for trusted programs, not a security-certified operating system sandbox.

## Changes

- Native child-process execution cooperatively yields to Node's event loop at statement checkpoints after approximately 2048 interpreter steps. This helps timers and IPC progress during compute-heavy loops; it is not parallel execution, real-time scheduling or a speedup guarantee.
- Native timer cancellation interrupts pending timer sleeps using the existing task context. Runtime disposal settles outstanding tracked sleep promises rather than leaving them pending. Browser execution lacks that native task context; immediate cancellation there is not guaranteed. External I/O is not generally cancellable.
- `task.active()` reports the number of tracked active tasks in the current runtime, including the caller if called within a tracked task.
- Finished processes release retained source and file maps, mailbox contents and the child-process reference. The exit result remains accessible until the host explicitly calls `reap(id)`. Reaping an active process returns false. The existing limit of 256 tracked records still applies; long-lived supervisors should reap completed apps.
- Per-application deadline and instruction budget options are validated. Supervisor `heapMB` configures the V8 old-space limit (32–512 MiB, default 96). This is NOT a total process memory cap. Deadlines are 1–86,400,000 milliseconds per attempt, instruction budget 1–1,000,000,000 steps. Default remains 30 seconds and 1 million steps. A service is an ordinary supervised process, not a systemd unit or privileged daemon.
- Child RPC requests have a bounded 64-entry pending queue and send-error cleanup. Retry clears queued inbound messages from the failed incarnation. Already-running host operations may still complete after a process stops.
- Telemetry is sampled every 250 ms and before a normal exit. `Supervisor.stats()` returns snapshots; metrics may be null until the first report. They describe the child Node.js process (runtime overhead included), not just Proton objects. RSS, heapUsed and heapTotal are bytes; cpuUserUs and cpuSystemUs are cumulative microseconds for the current attempt; uptimeMs and elapsedMs are milliseconds. `mailbox` and `pendingRPC` are counts. No CPU percentage or enforced CPU quota is implied.

## Native Proton monitoring

```proton
import process
import task
print(process.stats())
print(task.active())
```

Run with `node systems/cli.mjs monitor.ptn --process`. The stats call requires the process permission and follows the same visibility policy as process.list().

## Host example

```js
const id = supervisor.launch(source, {timeoutMs: 120000, maxSteps: 10000000, restarts: 1});
console.log(supervisor.stats());
const result = await supervisor.wait(id);
supervisor.reap(id);
```

For packaged apps, `launchPackage` accepts the same deadline and step options alongside grants and peer rules. Run `node systems/examples/service-demo.mjs` for a bounded background service and live metrics. The demo writes its ordinary audit log under `.proton-data`.

## Verification

Run `node verify.mjs` (Python and websockets are needed for relay tests), `node test-runtime-beta1.mjs` for focused tests, or `python build.py` to regenerate the browser compatibility editor. See BETA1-TESTS.txt for the actual regression run.

No changes to V8's garbage collector, full statement-bytecode compiler, OS sandbox, native GUI or graphical process management. No benchmark claims, long-duration soak testing, or cross-platform execution validation. The browser editor retains its limited host, and Studio, Academy, websites and ProtOS have not been updated to this native SDK.

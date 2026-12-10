# Proton 1.4 Alpha 3 — application security preview

Cumulative SDK based on Alpha 2. Requires Node.js 22+ on Linux for the new package host. Existing Supervisor API and browser tools are retained unchanged. Use PackageSupervisor for the new security controls.

## Package format
A `.papp` is a UTF-8 JSON file, not a ZIP. It has a manifest and a map of `.ptn` source files. Example: `systems/examples/notes.papp`. Manifest fields: `id` (lowercase letter followed by lowercase letters, digits or hyphens, max 64 characters), `name`, `version` (three numeric components), `entry` (existing source path), `permissions` (array of system/fs/process/ipc), optional `sendTo` and `receiveFrom` (arrays of application IDs). No native plugins or assets in this format yet. At most 64 source files and 4 MB of source. The host must approve grants independently of the declared permissions; manifest declarations never grant access by themselves.

Run:
```
node systems/package-cli.mjs systems/examples/notes.papp --grant=fs
```
Run without `--grant=fs` to observe permission denial. Package data is stored under `.proton-data/apps/notes/`; use the same trusted data root on subsequent runs. This example overwrites its note each run; the regression test separately verifies persistence across supervisor instances.

## Trusted host API
```js
import {PackageSupervisor} from './systems/packages.mjs';
const supervisor = new PackageSupervisor({root: './app-data'});
const id = supervisor.launchPackage(packageObject, {
  grants: ['fs', 'ipc'], sendTo: ['other-app'], receiveFrom: ['other-app'],
  restarts: 1
});
console.log(await supervisor.wait(id));
await supervisor.close();
```
Grants and peer lists must be subsets of manifest requests. For IPC both sender's approved sendTo and recipient's approved receiveFrom must match; both need ipc permission. The CLI only grants module permissions; a trusted supervisor host must configure peer grants for multiple apps. Existing legacy launch API remains available for trusted scripts; packaged and legacy processes cannot exchange messages. One running instance per package identity per supervisor.

## Security and limits
- Private files: simple names, rejection of symlinks and hard links, O_NOFOLLOW reads on Linux, exclusive temporary files and atomic replacement for writes. Operations are serialized per identity within a supervisor. 1 MB per text file, 64 files per app. No shared filesystem or subdirectory creation yet.
- Inherited process limits: V8 old-space limit (96 MB), execution step budget, per-attempt deadline, 16 concurrent processes by default, 256 process records, 64 KiB IPC payload and 64 queued messages.
- Bounded audit log: last 1000 events per supervisor, written as a session-specific JSONL file on graceful close. Records package launches, exits, retries and denied/failed RPCs. No tamper resistance, live persistence, retention policy or crash-proof logging.
- Identity is a trusted host-assigned identifier, not a cryptographically authenticated publisher. Do not grant a package an existing identity unless you trust its provenance. Only one supervisor should use a given trusted data root at a time. Other processes with the same OS user can bypass the broker's checks; directory checks do not defend against malicious concurrent filesystem mutation. No root required.
- This is NOT an OS security sandbox. Node children run under the same OS user. Do not run untrusted applications. Linux namespaces, seccomp, cgroups, signed packages, an installation database, persistent permission approvals and hostile-code audits remain future work. Native GUI, Studio and ProtOS integration not included.

## Tests
`node test-packages.mjs` tests package validation, explicit grants, persistence, app separation, traversal and symlink denial, IPC peer authorization, and audit output. `node verify.mjs` runs regression scripts. See ALPHA3-TESTS.txt for observed results.

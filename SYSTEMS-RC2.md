# Proton 1.4 RC2
Cumulative SDK hardening update. Node.js 22 tested on Linux.
- Reject case-insensitive source path conflicts, Windows reserved source names, duplicate permissions and oversized peer lists.
- Validate RPC operation names and arguments; reject expired processes and recheck queued private file operations before starting them.
- Preserve deadline failure when a late child result arrives.
- Regression suite: 37/37 scripts. New stress test launches 32 processes in four batches of eight; validates process limits, bounded IPC, cancellation, deadline retries and cleanup.
- Rebuilt browser bundles pass syntax checks. Browser execution blocked by Chromium administrator policy in this environment.
- Not a hardened OS sandbox. No guarantee against hostile same-user native processes or filesystem races. No long-duration soak test, native desktop installation tests, or Studio/Academy/website repackaging in this release.
Run `node verify.mjs` and `node test-systems-rc2.mjs` from the SDK directory.

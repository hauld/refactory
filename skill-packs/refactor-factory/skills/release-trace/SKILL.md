---
name: release-trace
description: Package a complete refactor change with requirement traceability, risks, approvals, and rollback evidence.
---

# Release Trace

Package the reviewed change, validation result, risks, deployment sequence, and rollback information needed for release.

For a fast case, keep the minimum trace from intent or invariant to change to validation in the release package. For governed work, read `../../references/traceability-contract.md` and mark each material path `complete`, `partial`, or `blocked`.

Create `release/package.md`. Add a portable JSON matrix and separate rollback file when risk or release governance requires them. Use DuckDB only for multi-case reporting; read `../../references/sql-tracking-reporting.md` when projecting or querying it.

---
name: migration-release-evidence
description: Assemble transport or PR evidence for an S/4 ABAP migration case, including rationale, deleted objects, tests, risks, approvals, and rollback notes.
metadata:
  short-description: Package migration release evidence
---

# Migration Release Evidence

Use this skill when validation artifacts are ready and the migration case is moving to transport or PR.

## Purpose

Create a release package that explains what changed, why it changed, what was removed, how behavior was validated, what risks remain, and how to roll back. The package is the final review surface for the full requirement-to-release trace.

## Inputs

- `01-case/case-summary.json`
- `03-intent/intent-map.json`
- `04-target/target-design.json`
- `05-refactor/semantic-diff.diff`
- `06-validation/validation-results.json`
- Approvals or sign-off notes.
- `06-validation/regression-gaps.md`

## Tool Use

- `transport.create` for SAP transport creation when authorized.
- Git PR creation when the target is repo-based.
- Artifact export to attach evidence to the change request.

## Output Artifacts

- `07-release/release-package.md`
- `07-release/transport-request.json`
- `07-release/rollback-plan.md`
- `07-release/risk-register.md`
- `07-release/traceability-matrix.json`

## Release Rules

- Summarize the business intent preserved, not only the code changed.
- List removed objects and explain why removal is safe.
- Include validation status and unresolved gaps.
- Rollback notes must identify whether rollback is code, config, transport sequencing, or feature switch.
- Produce one traceability row for each approved business rule or configuration requirement, linking `BR-/AC-` -> `F-` -> `TD-` -> `WO-`/change -> `VAL-/VR-` -> `REL-`.
- State `complete`, `partial`, or `blocked` per trace row. Do not hide missing or inferred evidence.
- Derive the package quality status from failed validations, critical evidence gaps, unresolved risks, and approvals.
- The DuckDB store is optional. If used, populate it from the case artifacts after review; do not make database availability a prerequisite for a fast-path refactor.

See `../../references/traceability-contract.md` and `../../references/operating-model.md`.

---
name: migration-release-evidence
description: Assemble transport or PR evidence for an S/4 ABAP migration case, including rationale, deleted objects, tests, risks, approvals, and rollback notes.
metadata:
  short-description: Package migration release evidence
---

# Migration Release Evidence

Use this skill when validation artifacts are ready and the migration case is moving to transport or PR.

## Purpose

Create a release package that explains what changed, why it changed, what was removed, how behavior was validated, what risks remain, and how to roll back.

## Inputs

- `01-case/case-summary.json`
- `03-intent/intent-map.json`
- `04-target/target-design.json`
- `05-refactor/semantic-diff.diff`
- `06-validation/validation-results.json`
- Approvals or sign-off notes.

## Tool Use

- `transport.create` for SAP transport creation when authorized.
- Git PR creation when the target is repo-based.
- Artifact export to attach evidence to the change request.

## Output Artifacts

- `07-release/release-package.md`
- `07-release/transport-request.json`
- `07-release/rollback-plan.md`
- `07-release/risk-register.md`

## Release Rules

- Summarize the business intent preserved, not only the code changed.
- List removed objects and explain why removal is safe.
- Include validation status and unresolved gaps.
- Rollback notes must identify whether rollback is code, config, transport sequencing, or feature switch.

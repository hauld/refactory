---
name: migration-case-discovery
description: Open an ABAP migration case by identifying the reviewed object, owner, usage, process context, and evidence for why it was selected.
metadata:
  short-description: Open an ABAP migration case
---

# Migration Case Discovery

Use this skill at the start of an R/3 or ECC to S/4 custom-code migration case. For a large module, create one parent case and identify the initial object set rather than opening unrelated one-object cases.

## Purpose

Create the first current-state package for a migration case. The output should explain what object or module is under review, which business process it supports, who owns it, how often it runs, and why it was selected. Preserve the R/3 or ECC source as an immutable snapshot; it is current-state evidence, not the target design.

## Inputs

- Seed object name and type, such as `ZSD_CREDIT_RELEASE` / `PROG`.
- Source system, such as `ECC_DEV`.
- Optional usage trace, ATC export, or custom-code inventory entry.

## Tool Use

Prefer structured tool calls over manual inference:

- `adt.source.get` for package, ownership hints, and source metadata.
- `adt.whereUsed.search` for caller context.
- `runtime.trace.import` for usage and transaction evidence.
- `adt.atc.run` or imported ATC results for selection rationale.

See `../../references/tool-contracts.md` for expected contracts.

## Output Artifacts

- `01-case/case-summary.json`
- `01-case/case-brief.md`
- `01-case/selection-rationale.md`
- `01-case/current-state/source-manifest.json`

## Decision Rules

- Do not classify implementation details as business intent yet.
- If ownership or process is uncertain, mark it as an evidence gap instead of guessing.
- Include enough identifiers that downstream tools can fetch source and where-used data.
- Assign stable `CASE-` and `OBJ-` identifiers and record source system, snapshot timestamp, revision, and source references.
- Mark the case as `fast-path` or `governed-path` based on risk, scope, callers, and business criticality.

See `../../references/operating-model.md` and `../../references/traceability-contract.md`.

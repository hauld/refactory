---
name: abap-code-intelligence
description: Analyze ABAP source, callers, database access, enhancements, APIs, ATC findings, and runtime traces for an S/4 migration case.
metadata:
  short-description: Analyze ABAP migration dependencies
---

# ABAP Code Intelligence

Use this skill after a migration case has a confirmed source object or module scope.

## Purpose

Build the technical current-state graph for the object or module under review. Capture source code, inbound callers, outbound dependencies, SQL access, enhancements, API calls, ATC findings, and runtime trace signals.

## Inputs

- `01-case/case-summary.json`
- `01-case/current-state/source-manifest.json`
- Seed source object and system.
- Optional trace, ATC, and where-used exports.

## Tool Use

- `adt.source.get` for source code and metadata.
- `adt.whereUsed.search` for inbound and outbound references.
- `abap.sql.scan` for database access and obsolete model risk.
- `adt.atc.run` for S/4 readiness findings.
- `runtime.trace.import` for runtime frequency and caller evidence.

## Output Artifacts

- `02-code-intelligence/source.abap`
- `02-code-intelligence/dependency-graph.json`
- `02-code-intelligence/findings.json`
- `02-code-intelligence/runtime-profile.json`
- `02-code-intelligence/code-intelligence-notes.md`

## Analysis Guidance

- Separate factual observations from recommendations.
- Tag each dependency as `keep`, `replace`, `remove`, or `unknown`.
- Mark direct table access, unreleased APIs, classic user exits, generated code, dynamic calls, and update tasks explicitly.
- Preserve line numbers where available.
- Assign stable `OBJ-` identifiers to source and target objects and `F-` identifiers to findings.
- Keep raw tool output attached or referenced, but normalize the review-facing result into JSON with source, timestamp, status, and confidence.
- For modules, distinguish object-level dependencies from business-capability relationships and identify the first safe work-order boundaries.

The source snapshot remains the baseline for semantic comparison; do not treat every observed implementation detail as required behavior.

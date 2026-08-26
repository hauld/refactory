---
name: abap-migration-validation
description: Build and evaluate validation evidence for ABAP S/4 migration changes using ATC, ABAP Unit, business scenarios, regression traces, and intent traceability.
metadata:
  short-description: Validate migrated ABAP behavior
---

# ABAP Migration Validation

Use this skill after a refactor proposal or patch exists.

## Purpose

Validate that the S/4 target preserves approved business intent while removing obsolete implementation details.

## Inputs

- `03-intent/intent-map.json`
- `04-target/target-design.json`
- `05-refactor/semantic-diff.diff`
- Target source or patch.

## Tool Use

- `adt.atc.run` for S/4 readiness and clean-core checks.
- ABAP Unit runner through ADT or CI.
- Runtime trace comparison where available.
- Business scenario regression runner or manual evidence import.

## Output Artifacts

- `06-validation/validation-plan.md`
- `06-validation/test-scenarios.json`
- `06-validation/validation-results.json`
- `06-validation/regression-gaps.md`

## Validation Rules

- Every approved business rule needs at least one validation scenario.
- Deleted implementation details should not be tested as requirements unless a business rule depends on them.
- Failures must identify whether the issue is code, configuration, data setup, or missing evidence.
- Do not mark the case releasable while P1 ATC findings or unreviewed regression gaps remain.

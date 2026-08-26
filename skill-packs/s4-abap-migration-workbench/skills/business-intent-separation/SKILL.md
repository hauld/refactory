---
name: business-intent-separation
description: Separate durable business rules from obsolete ABAP implementation details during an S/4 migration case.
metadata:
  short-description: Separate business intent from legacy mechanics
---

# Business Intent Separation

Use this skill after code intelligence artifacts exist.

## Purpose

Identify which behaviors must survive the migration and which implementation details should be deleted, replaced, or delegated to S/4 standard.

## Inputs

- `01-case/case-summary.json`
- `02-code-intelligence/dependency-graph.json`
- `02-code-intelligence/findings.json`
- Source snippets and runtime traces.
- Consultant or process-owner evidence when available.

## Output Artifacts

- `03-intent/intent-map.json`
- `03-intent/business-rules.md`
- `03-intent/retire-candidates.md`
- `03-intent/evidence-gaps.md`

## Decision Rules

- A business rule needs evidence from usage, source behavior, tests, process owner confirmation, or production incidents.
- An implementation detail should be retired when S/4 standard owns the behavior or the detail exists only because of the ECC data model.
- Do not approve intent only because code exists.
- If a rule changes money, compliance, inventory, delivery, or customer commitment, require explicit owner evidence.

## Output Labels

Use these labels in `intent-map.json`:

- `approved-business-rule`
- `candidate-business-rule`
- `obsolete-implementation`
- `standard-owned-behavior`
- `evidence-gap`

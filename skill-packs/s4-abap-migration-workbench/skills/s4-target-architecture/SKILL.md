---
name: s4-target-architecture
description: Compare S/4 standard coverage, released APIs, extension points, configuration, and side-by-side options for an ABAP refactor case.
metadata:
  short-description: Design the S/4 target approach
---

# S/4 Target Architecture

Use this skill after durable business intent has been separated from legacy mechanics.

## Purpose

Select the smallest clean-core S/4 target design that preserves approved business intent. This is the SAP equivalent of a technical blueprint: it should allocate behavior to standard capability, released extension, configuration, or side-by-side component.

## Inputs

- `03-intent/intent-map.json`
- `02-code-intelligence/dependency-graph.json`
- S/4 simplification, released API, BAdI, and configuration catalog results.

## Tool Use

- `s4.catalog.search` for standard capabilities, released APIs, and extension points.
- `adt.atc.run` against target skeletons when available.
- Local architecture constraints, such as "released APIs only" or "side-by-side preferred for cross-system workflow".

## Output Artifacts

- `04-target/target-design.json`
- `04-target/decision-matrix.md`
- `04-target/source-to-target-map.md`
- `04-target/architecture-rationale.md`

## Decision Rules

- Prefer S/4 standard behavior over custom code.
- Prefer released extension points over classic exits, modifications, or unreleased APIs.
- Prefer configuration over custom tables when configuration can own the variation.
- Use side-by-side only when in-system extension is not clean-core compliant or the process crosses system boundaries.
- Show rejected options and why they were rejected.
- Assign stable `TD-` identifiers to target decisions and link each decision to the `BR-` rules and `OBJ-` objects it affects.
- Record release or edition assumptions when API or extension availability depends on the S/4 target.

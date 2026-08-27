# AGENTS.md

## Workspace Purpose

This repository prototypes a SAP R/3 or ECC to S/4HANA custom-code modernization workbench and its supporting skill pack.

The operating promise is:

> Preserve business value. Simplify technology. Accelerate the move to S/4HANA.

The workbench is designed as a three-pane experience:

- Left: developer and consultant conversation.
- Center: analysis canvas for source-to-target design, dependency graphs, and validation views.
- Right: artifact folders containing source, Markdown, JSON, diffs, and release evidence.

## Repository Layout

- `index.html`: static migration workbench prototype.
- `s4_developer_refactor_workbench .html`: reference visual style.
- `skill-packs/s4-abap-migration-workbench/`: repo-local SAP migration skills, flow, tool contracts, and references.
- `skill-packs/refactor-factory/`: technology-neutral core skills with pluggable source, target, and cross-stack profiles.
- `skill-packs/refactor-factory/templates/`: reusable workspace and module manifests for new refactor streams.
- `sample-artifacts/SD-0142/`: representative Order-to-Cash credit-release migration case.
- `db/schema.sql`: DuckDB schema for cases, artifacts, evidence, requirements, changes, validation, release, and traceability.
- `db/seed.sql`: sample database seed for `SD-0142`.
- `data/refactory.duckdb`: generated local DuckDB database; rebuild from schema and seed when needed.
- `outputs/`: generated presentation deliverables.
- `tmp/slides/`: presentation build and preview scratch files.

## Core Operating Model

Use this hierarchy and sequence for modernization work across SAP, .NET, and other supported stacks:

```text
workspace
  -> module
    -> case
      -> work orders
        -> changes and validation evidence

R/3 or ECC source
  -> current-state analysis
  -> business intent and acceptance criteria
  -> target blueprint
  -> bounded refactor work orders
  -> validation
  -> release package
```

Old source code is an immutable current-state baseline. It explains how the system works today, but it is not automatically the business specification and it does not define the S/4 target.

Requirements define what must remain true. The S/4 blueprint defines where behavior belongs: standard capability, released API, released BAdI or extension point, configuration, custom in-system code, or side-by-side service.

For non-SAP work, the target blueprint uses the relevant platform profile. For example, a .NET target may choose modern .NET, ASP.NET Core, EF Core, modularization, containerization, or a cloud service. For cross-stack work, load both source and target profiles plus a mapping profile.

## Fast Path and Governed Path

Use the fast path for an isolated, low-risk object or mechanical change. Produce a case folder with:

- source reference or snapshot
- semantic diff
- assumptions
- ATC result
- tests
- review status

Use the governed path for modules, high-risk business rules, multiple callers, direct table access, unreleased APIs, critical finance/logistics/sales behavior, or incomplete regression coverage. Use stable traceability IDs, bounded work orders, approvals, validation results, risks, and a release matrix.

Do not make DuckDB a prerequisite for a fast-path refactor. The case-folder Markdown and JSON artifacts are the execution contract. DuckDB is an optional reporting and portfolio-governance projection. A module manifest pins the source and target profiles for all cases in that modernization stream.

## Traceability Contract

Use stable IDs throughout a case:

| Prefix | Meaning |
| --- | --- |
| `CASE-` | Migration case or module |
| `OBJ-` | Current or target object |
| `BR-` | Business rule |
| `AC-` | Acceptance criterion |
| `F-` | Source, ATC, or analysis finding |
| `TD-` | S/4 target decision |
| `WO-` | Bounded work order |
| `VAL-` | Validation scenario |
| `VR-` | Observed validation result |
| `REL-` | Release package |

The preferred trace is:

```text
BR/AC -> F -> TD -> WO/change -> VAL/VR -> REL
```

Evidence status must be explicit: `confirmed`, `inferred`, `missing`, or `contradicted`. Missing evidence may allow analysis to continue, but it must block or constrain mutation and release decisions according to risk.

## SAP Tool Layer

Skills should call normalized adapters, not depend on raw CLI formatting. The intended tool layer includes:

- `adt.source.get`: source and repository metadata.
- `adt.whereUsed.search`: callers and usages.
- `abap.sql.scan`: database access and obsolete-model risk.
- `adt.atc.run`: ATC and clean-core checks.
- `runtime.trace.import`: SAT/ST12/runtime usage evidence.
- `s4.catalog.search`: standard capabilities, released APIs, BAdIs, and extension points.
- `abap.patch.prepare`: bounded patch preparation.
- `abap.unit.run`: ABAP Unit execution.
- `transport.create`: authorized transport preparation.

Keep raw tool output as an attachment when useful, but normalize review-facing results into stable JSON with source, timestamp, status, and confidence.

## Module Work

Treat a large module as one parent case with multiple object groups or business-slice work orders. Do not duplicate a shared business rule for every object.

Sequence work orders by dependency and business boundary. Typical groups include:

- standard behavior replacement
- retained custom business rule
- configuration and integration
- caller or batch-path regression
- retirement and cleanup

Validate both object-level behavior and end-to-end module scenarios. A module is not releasable because one object compiles or passes ATC.

## Coding and Editing Rules

- Preserve existing user changes; do not reset or overwrite unrelated work.
- Prefer `rg` and `rg --files` for discovery.
- Use `apply_patch` for manual file edits.
- Keep changes scoped to the requested feature or artifact.
- Prefer existing repo patterns over new abstractions.
- Use ASCII by default.
- Add comments only where they clarify non-obvious logic.
- Keep generated artifacts reproducible from their source files.

## Validation Commands

Validate JSON artifacts:

```sh
find sample-artifacts skill-packs -name '*.json' -print0 \
  | xargs -0 -n1 python3 -m json.tool >/dev/null
```

Rebuild the local sample database:

```sh
duckdb data/refactory.duckdb < db/schema.sql
duckdb data/refactory.duckdb < db/seed.sql
```

Review case quality:

```sh
duckdb -header -column data/refactory.duckdb \
  "SELECT * FROM v_case_quality WHERE case_id = 'SD-0142';"
```

Review incomplete or failed trace rows:

```sh
duckdb -header -column data/refactory.duckdb \
  "SELECT trace_id, requirement_id, trace_status, validation_result, confidence
   FROM v_traceability_matrix
   WHERE case_id = 'SD-0142'
     AND (trace_status <> 'complete' OR validation_result <> 'pass');"
```

## Presentation Work

For PowerPoint work, read the PowerPoint skill instructions first. Use the installed artifact-tool JavaScript workflow, render previews, inspect important slides, and export the final file to an `outputs/<deck-name>/output.pptx` directory. Keep previews, builders, and verification records under `tmp/slides/`.

## Definition of Done

A migration workflow change is complete when:

- source, intent, target, change, validation, and release artifacts are linked;
- large-module scope is split into bounded work orders;
- failures and evidence gaps are visible rather than silently ignored;
- the quality status reflects actual validation and release blockers;
- JSON is valid and the DuckDB schema and reporting queries pass;
- user-facing prototypes or decks are rendered and inspected when changed.

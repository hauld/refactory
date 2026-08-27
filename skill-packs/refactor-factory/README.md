# Refactor Factory Skill Pack

Technology-neutral skills for traceable software refactoring and modernization.

```text
source profile + target profile
  -> relevant current state + intent
  -> target decision
  -> [target slice when uncertain]
  -> complete change
  -> validation
  -> release trace
```

## Profiles

- `profiles/abap-r3-ecc.md`: R/3 or ECC source discovery and ABAP current-state analysis.
- `profiles/s4-abap.md`: S/4HANA target design, clean-core choices, released APIs, BAdIs, CDS, RAP, and transports.
- `profiles/dotnet.md`: .NET source and target analysis using solution/project metadata, Roslyn, NuGet, tests, runtime telemetry, and CI/CD.
- `profiles/abap-to-dotnet.md`: semantic mapping rules for cross-stack ABAP-to-.NET work.

Profiles are composable:

```json
{"sourceProfile": "abap-r3-ecc", "targetProfile": "s4-abap"}
{"sourceProfile": "abap-r3-ecc", "targetProfile": "dotnet", "mappingProfile": "abap-to-dotnet"}
{"sourceProfile": "dotnet", "targetProfile": "dotnet"}
```

## Execution Modes

- `fast`: default for an isolated, understood change. Keep one manifest, the change, validation results, assumptions, and review status.
- `governed`: use for business-critical, cross-stack, multi-object, data/API, or weak-evidence work. Add explicit intent, decisions, work orders, and traceability where they improve review.

The case folder is the execution contract. DuckDB is an optional projection for portfolio reporting and cross-case review.

Run the selected flow from one user request. Do not pause at every stage. Ask only when a missing answer could change business behavior, architecture, destructive scope, or release safety; group related questions into one decision point.

Create the smallest useful artifact set. A target slice, decision matrix, dependency graph, runtime profile, work order, evidence-gap file, and DuckDB projection are conditional, not default paperwork.

## Workspace and Module Model

Use this hierarchy for more than one migration stream:

```text
workspace
  -> modules
    -> cases
      -> [work orders when needed]
        -> changes and validation evidence
```

A workspace contains shared profiles, tool adapters, traceability policy, and reporting conventions. A module is a bounded modernization stream such as `R/3 to S/4HANA` or `R/3 to .NET`; it pins the source profile, target profile, mapping profile, and owners. Each case chooses its execution mode from scope and risk.

Start new work from `templates/workspace-template/`. It includes module templates for the two supported R/3 starting points:

- `templates/workspace-template/modules/r3-to-s4/`
- `templates/workspace-template/modules/r3-to-dotnet/`

## Core Skills

1. `refactor-case-routing`
2. `source-discovery`
3. `intent-modeling`
4. `target-blueprint`
5. `target-slice`
6. `complete-change-generation`
7. `change-validation`
8. `release-trace`

See `workflow.json`, `references/profile-contract.md`, `references/traceability-contract.md`, and `references/sql-tracking-reporting.md`.

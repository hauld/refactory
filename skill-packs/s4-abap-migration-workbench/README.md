# S/4 ABAP Migration Workbench Skill Pack

> Compatibility profile for the generic `skill-packs/refactor-factory` pack.

For new cross-stack work, use `skill-packs/refactor-factory` and load `abap-r3-ecc`, `s4-abap`, or another source/target profile. This directory remains as the detailed SAP-specific pack and sample-compatible implementation.

This pack models a business-safe R/3 or ECC to S/4HANA custom-code modernization workflow. It is designed for a workbench where the left pane is the developer conversation, the center pane is the analysis canvas, and the right pane is the artifact folder.

The pack is repo-local by design. Copy individual skill folders into a Codex skills directory only after the tool contracts are connected to real systems.

## Operating Model

The flow follows a lightweight Requirements -> Blueprint -> Work Order -> Validation loop:

```text
R/3 source + SAP signals -> business intent -> S/4 blueprint -> bounded work orders -> validation -> release
```

Old source code is retained as an immutable current-state snapshot. It informs the blueprint and work orders, but it does not override business intent. See `references/operating-model.md` and `references/traceability-contract.md`.

Use the fast path for isolated low-risk changes. Use the governed path for modules, high-risk business rules, multiple callers, unreleased APIs, direct table access, or incomplete regression evidence.

## Flow

1. `migration-case-discovery`
2. `abap-code-intelligence`
3. `business-intent-separation`
4. `s4-target-architecture`
5. `abap-refactor-generation` (work orders plus target changes)
6. `abap-migration-validation`
7. `migration-release-evidence` (traceability matrix plus release package)

## Shared Artifact Rule

Each skill should produce structured artifacts first and chat explanations second. Downstream skills should consume the artifacts from earlier stages instead of relying on conversation history. Use stable `BR`, `AC`, `F`, `TD`, `WO`, `VAL`, `VR`, and `REL` IDs throughout the case.

For large modules, keep one parent case and create bounded work orders for object groups or business slices. Do not create a full database record for every intermediate thought.

## Tool Layer

The expected tool layer can wrap `adt-cli`, ATC exports, trace exports, simplification item catalogs, released API catalogs, and transport or Git operations. See `references/tool-contracts.md`.

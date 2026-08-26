# S/4 ABAP Migration Workbench Skill Pack

This pack models an evidence-led R/3 or ECC to S/4HANA custom-code migration workflow. It is designed for a workbench where the left pane is the developer conversation, the center pane is the analysis canvas, and the right pane is the artifact folder.

The pack is repo-local by design. Copy individual skill folders into a Codex skills directory only after the tool contracts are connected to real systems.

## Flow

1. `migration-case-discovery`
2. `abap-code-intelligence`
3. `business-intent-separation`
4. `s4-target-architecture`
5. `abap-refactor-generation`
6. `abap-migration-validation`
7. `migration-release-evidence`

## Shared Artifact Rule

Each skill should produce structured artifacts first and chat explanations second. Downstream skills should consume the artifacts from earlier stages instead of relying on conversation history.

## Tool Layer

The expected tool layer can wrap `adt-cli`, ATC exports, trace exports, simplification item catalogs, released API catalogs, and transport or Git operations. See `references/tool-contracts.md`.

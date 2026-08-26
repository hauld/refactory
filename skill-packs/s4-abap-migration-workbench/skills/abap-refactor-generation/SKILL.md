---
name: abap-refactor-generation
description: Generate minimal ABAP target skeletons, semantic diffs, and configuration change proposals for an approved S/4 migration design.
metadata:
  short-description: Generate ABAP refactor artifacts
---

# ABAP Refactor Generation

Use this skill only after business intent and target architecture artifacts exist.

## Required Inputs

- `03-intent/intent-map.json`
- `04-target/target-design.json`
- `04-target/source-to-target-map.md`
- Relevant source snippets.

## Purpose

Produce the smallest target implementation that preserves approved business intent. The generated code should delete obsolete mechanics instead of recreating them with newer syntax.

## Tool Use

- `abap.patch.prepare` to prepare target objects and diffs.
- `adt.source.get` to confirm source context before producing patches.
- `adt.atc.run` to check generated target code when connected.

## Output Artifacts

- `05-refactor/target-skeleton.abap`
- `05-refactor/semantic-diff.diff`
- `05-refactor/config-changes.json`
- `05-refactor/refactor-notes.md`

## Guardrails

- Do not generate code for unapproved business rules.
- Do not port direct access to obsolete S/4 data models.
- Keep generated classes thin and explicit.
- Include deletion candidates and configuration changes alongside code.
- Preserve traceability from each code path to a business rule ID.

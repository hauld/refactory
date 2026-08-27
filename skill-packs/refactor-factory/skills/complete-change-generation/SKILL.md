---
name: complete-change-generation
description: Generate a complete, reviewable refactor change from approved intent and target decisions, using work orders only when needed.
---

# Complete Change Generation

Generate the smallest complete change that satisfies approved intent: code, configuration, migration, tests, deployment, and documentation only where needed.

Use one change manifest for a fast case. Create `WO-` work orders only when separate ownership, sequencing, review, or rollback boundaries justify them. Do not split work by file count.

Never invent business behavior. Keep removals and assumptions explicit, and preserve existing repository conventions.

Output target files and `target/change-manifest.json`. Add work-order files and a semantic diff when they materially improve coordination or review. For governed trace fields, read `../../references/traceability-contract.md`.

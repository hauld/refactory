---
name: refactor-case-routing
description: Select source and target technology profiles and choose fast or governed refactor execution.
---

# Refactor Case Routing

Resolve the workspace, module, source, target, scope, and risk. Load only the selected profiles; load a mapping profile only for a cross-stack semantic change.

Default to `fast`. Use `governed` when business-critical behavior, several coupled objects, data/API contracts, cross-stack semantics, destructive retirement, or weak regression evidence make additional review valuable.

Write one `case-manifest.json` with IDs, selected profiles, scope, owners, mode, risk, assumptions, and rationale. Continue without asking unless unresolved information could materially change behavior, architecture, or safety; group necessary questions.

Read `../../references/profile-contract.md` only when creating or adapting a technology profile.

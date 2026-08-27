---
name: source-discovery
description: Build an immutable current-state baseline and dependency graph for any supported source technology.
---

# Source Discovery

Use the source profile to inspect only what can affect the scoped change: source, callers, dependencies, data, configuration, runtime behavior, and tests as relevant.

Preserve the relevant source baseline and separate observations from recommendations. Give stable IDs to components or findings only when they will be referenced later. Record provenance and confidence for consequential findings.

Stop discovery when the change boundary and key unknowns are clear. Do not exhaustively inventory a module or treat implementation as business intent.

Always update `current-state/source-manifest.json`. Add a dependency graph, findings file, or runtime profile only when each contributes to a decision or validation plan.

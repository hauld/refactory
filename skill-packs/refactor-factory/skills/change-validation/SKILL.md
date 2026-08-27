---
name: change-validation
description: Validate complete refactor changes against business intent, technical contracts, runtime behavior, and operational constraints.
---

# Change Validation

Validate the change with the source and target platform checks appropriate to its risk. Do not run every possible check by default.

Record expected and observed results. Use `VAL-` and `VR-` IDs when results enter the governed trace. Add module or end-to-end scenarios only for behavior crossing the changed boundary.

Do not mark release-ready while critical behavior is untested, a relevant check fails, or a material evidence gap is hidden.

Always output `validation/results.json`. Add separate scenarios or gaps files when they are substantial enough to review independently.

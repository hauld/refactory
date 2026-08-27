---
name: target-slice
description: Build a small executable or reviewable spike when target architecture or integration behavior remains uncertain.
---

# Target Slice

Use only when a material target boundary, API, data contract, or runtime behavior remains uncertain after design. Build the smallest executable or reviewable spike that resolves that uncertainty.

Record the question, result, and affected decision. Assign an `SL-` ID only if the slice is part of the governed trace.

Skip this skill when the target pattern is understood and can be validated directly. A governed case does not automatically require a slice.

When used, output one target-slice note or manifest plus the minimal spike files. Do not turn the spike into a second implementation.

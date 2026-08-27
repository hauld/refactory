# Traceability Contract

Every case uses stable IDs so review does not depend on filenames or chat history.

| Prefix | Record | Example |
| --- | --- | --- |
| `CASE-` | Migration case or module | `CASE-SD-0142` |
| `OBJ-` | Current or target object | `OBJ-ZSD-CREDIT-RELEASE` |
| `BR-` | Business rule | `BR-02` |
| `AC-` | Acceptance criterion | `AC-BR02-01` |
| `F-` | Source or ATC finding | `F-003` |
| `TD-` | S/4 target decision | `TD-02` |
| `WO-` | Bounded work order | `WO-002` |
| `VAL-` | Validation scenario | `VAL-BR02-01` |
| `VR-` | Observed validation result | `VR-002` |
| `REL-` | Release package | `REL-0142` |

Each work order should include a trace block:

```yaml
workOrder: WO-002
requirements: [BR-02, AC-BR02-01]
sourceFindings: [F-003]
targetDecisions: [TD-02]
affectedObjects: [OBJ-ZSD-CREDIT-RELEASE, OBJ-ZCL-SD-RELEASE-RULE]
validationScenarios: [VAL-BR02-01]
releasePackage: REL-0142
```

Evidence should be classified as `confirmed`, `inferred`, `missing`, or `contradicted`. A case can proceed for analysis with missing evidence, but mutation and release gates must state what remains unresolved.

## Minimum Quality Gate

An item is ready for review when every approved business rule has a target decision, a work order or explicit retirement decision, and at least one validation scenario. It is ready for release only when no critical evidence gap, failed validation, unresolved high-risk finding, or rejected approval remains.

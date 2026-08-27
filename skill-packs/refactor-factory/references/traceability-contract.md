# Generic Traceability Contract

Use stable IDs independent of language or repository layout.

| Prefix | Record |
| --- | --- |
| `WS-` | Workspace |
| `MOD-` | Refactor module |
| `CASE-` | Refactor case |
| `OBJ-` | Source or target component |
| `BR-` | Business rule |
| `AC-` | Acceptance criterion |
| `F-` | Source or analysis finding |
| `TD-` | Target decision |
| `SL-` | Target slice |
| `WO-` | Work order |
| `VAL-` | Validation scenario |
| `VR-` | Observed validation result |
| `REL-` | Release package |

Use the smallest trace that still lets a reviewer connect intent, change, and validation:

```text
intent or invariant -> change -> validation -> release
```

For governed work, add only the intermediate records that carry a material finding, decision, slice, or work boundary:

```text
BR/AC -> [F] -> [TD] -> [SL] -> [WO]/change -> VAL/VR -> REL
```

When a work order is needed, its trace block may include:

```yaml
workOrder: WO-001
requirements: [BR-001, AC-BR001-01]
sourceFindings: [F-001]
targetDecisions: [TD-001]
targetSlice: SL-001
affectedObjects: [OBJ-source-001, OBJ-target-001]
validationScenarios: [VAL-BR001-01]
releasePackage: REL-001
```

Omit unused optional fields rather than creating placeholder records. Evidence status is `confirmed`, `inferred`, `missing`, or `contradicted`. Trace completeness and validation outcome are separate release signals.

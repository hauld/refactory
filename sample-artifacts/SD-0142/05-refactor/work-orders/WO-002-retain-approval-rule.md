# WO-002 Retain Approval Rule as a Thin Extension

## Summary

Preserve the approved high-value approval-routing rule in a thin S/4 extension implementation without recreating ECC credit calculations.

## In Scope

- Implement `ZCL_SD_RELEASE_RULE`.
- Preserve the 250k threshold.
- Resolve approval group through maintainable configuration.

## Out of Scope

- S/4 standard credit exposure calculation.
- Reimplementation of the `SD_ORDER_CREDIT_CHECK` function module.
- Notification transport.

## Requirements

- `BR-01`: Healthy-credit orders below 250k release automatically.
- `BR-02`: Orders above 250k require approval routing before release.
- `AC-BR02-01`: Orders above 250k route for approval before release.

## Target Decisions

- `TD-02`: Implement the released before-save BAdI.
- `TD-03`: Move approval mapping to maintainable configuration.

## Affected Objects

- `OBJ-ZSD-CREDIT-RELEASE`
- `OBJ-ZCL-SD-RELEASE-RULE`
- `OBJ-ZCREDIT-ROUTE`

## Validation Scenarios

- `VAL-BR01-01`: Order 100k, healthy credit -> `auto-release`.
- `VAL-BR02-01`: Order 300k, healthy credit -> `approval-required`.
- `VAL-CFG05-01`: Sales org 2000 -> `CREDIT_B`.

## Traceability

```yaml
workOrder: WO-002
requirements: [BR-01, BR-02, AC-BR02-01]
sourceFindings: [F-003]
targetDecisions: [TD-02, TD-03]
affectedObjects: [OBJ-ZSD-CREDIT-RELEASE, OBJ-ZCL-SD-RELEASE-RULE, OBJ-ZCREDIT-ROUTE]
validationScenarios: [VAL-BR01-01, VAL-BR02-01, VAL-CFG05-01]
releasePackage: REL-0142
```

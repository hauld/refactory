# WO-001 Remove Obsolete Credit Mechanics

## Summary

Remove direct `KNKK` access, the custom exposure calculation, and the classic credit-check function call. S/4HANA Credit Management becomes the owner of credit exposure and credit blocking.

## In Scope

- Remove the direct `KNKK` read from `ZSD_CREDIT_RELEASE`.
- Remove the `SKFOR + SSOBL` exposure calculation.
- Remove the `SD_ORDER_CREDIT_CHECK` call.
- Preserve the standard credit-block outcome.

## Out of Scope

- Approval threshold logic.
- Approval group configuration.
- Notification replacement.

## Requirements

- `BR-03`: Credit-blocked orders remain blocked by standard S/4 Credit Management.

## Target Decisions

- `TD-01`: Adopt S/4HANA Credit Management.
- `TD-04`: Retire obsolete credit mechanics.

## Affected Objects

- `OBJ-ZSD-CREDIT-RELEASE`
- `OBJ-MV45AFZZ`
- `OBJ-KNKK`

## Validation Scenarios

- `VAL-BR03-01`: Order 50k, credit blocked -> `credit-block`.
- `VAL-BR04-01`: Order 300k plus credit blocked -> `block-and-approval`.

## Traceability

```yaml
workOrder: WO-001
requirements: [BR-03]
sourceFindings: [F-001, F-002]
targetDecisions: [TD-01, TD-04]
affectedObjects: [OBJ-ZSD-CREDIT-RELEASE, OBJ-MV45AFZZ, OBJ-KNKK]
validationScenarios: [VAL-BR03-01, VAL-BR04-01]
releasePackage: REL-0142
```

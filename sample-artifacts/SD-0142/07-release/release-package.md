# Release Package

Case: `SD-0142`

Object: `ZSD_CREDIT_RELEASE`

Target: `ZCL_SD_RELEASE_RULE` plus approval routing configuration.

## Preserved Intent

- High-value orders above 250k require approval routing.
- Standard S/4 Credit Management owns credit exposure and credit block behavior.

## Removed Mechanics

- Direct `KNKK` read.
- Custom exposure calculation.
- `SD_ORDER_CREDIT_CHECK` function module call.
- Candidate removal: `ZCREDIT_ROUTE`, `Z_SEND_APPROVAL`.

## Validation

Current status: not releasable. Scenario `CFG-05` fails pending sales org 2000 approval group confirmation.

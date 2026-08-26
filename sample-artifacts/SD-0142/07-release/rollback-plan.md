# Rollback Plan

Rollback is transport-based for ABAP code and configuration-based for approval routing.

1. Revert `ZCL_SD_RELEASE_RULE` transport if production issue is in the custom threshold rule.
2. Restore prior approval routing configuration if the issue is sales-organization mapping.
3. Do not restore direct `KNKK` access unless explicitly approved as an emergency workaround.

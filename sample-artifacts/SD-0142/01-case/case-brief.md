# Migration Case SD-0142

Object `ZSD_CREDIT_RELEASE` implements custom credit-release checks for sales order save processing.

The case was selected because it runs frequently, reads classic credit-management persistence directly, and duplicates behavior now owned by S/4HANA Credit Management.

Primary owner: SD Platform Team.

Business owner: Credit Control.

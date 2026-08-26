# Code Intelligence Notes

The code combines two concerns:

- Credit exposure decision, now standard-owned in S/4HANA Credit Management.
- High-value approval routing, which remains a confirmed custom requirement.

The most important technical risks are direct `KNKK` access and procedural use of `SD_ORDER_CREDIT_CHECK`.

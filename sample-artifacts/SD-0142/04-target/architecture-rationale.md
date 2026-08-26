# Architecture Rationale

The target design keeps only the high-value approval-routing rule. Credit exposure and credit block behavior are delegated to S/4HANA Credit Management.

This minimizes custom code, avoids obsolete persistence access, and keeps release behavior traceable to approved business intent.

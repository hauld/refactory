# Mapping Profile: ABAP to .NET

Load only for an ABAP-to-.NET transformation. Do not translate syntax mechanically; resolve these semantic mappings in the target blueprint:

- ABAP LUW, update task, and commit behavior -> .NET transaction and consistency boundary.
- DDIC structures and tables -> domain models, persistence schema, and migration strategy.
- User exits and BAdIs -> interfaces, extension services, events, or configuration.
- Authorization objects -> application roles, policies, service authorization, and audit.
- RFC, IDoc, and BAPI -> versioned API, messaging contract, or integration adapter.
- Background jobs -> worker, scheduler, retry, idempotency, and observability design.
- SAP messages and exceptions -> user-facing error contract and operational diagnostics.
- Transports and customizing -> repository changes, database migrations, deployment configuration, and rollback.

Do not claim semantic equivalence because the target compiles. Require explicit acceptance criteria for transactionality, authorization, error handling, data precision, timing, retries, and side effects.

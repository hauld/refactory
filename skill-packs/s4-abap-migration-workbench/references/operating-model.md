# Lightweight Operating Model

Use the file-based case as the execution contract. A local DuckDB database may index the artifacts later for portfolio reporting, but agents should not need a database to complete a single work order.

## Case Layers

```text
current-state/  R/3 or ECC source snapshot, dependencies, ATC, SQL, runtime
intent/         business rules and acceptance criteria
blueprint/      S/4 target design and source-to-target mapping
work-orders/    bounded implementation tasks
target/         generated ABAP/CDS/configuration changes
validation/     scenarios, observed results, gaps
release/        transport/PR, traceability matrix, risks, rollback
```

The old source is an immutable current-state artifact. It is evidence about how the system works today, not the target design and not automatically the business specification.

## Fast Path and Governed Path

- Fast path: one isolated, low-risk object or change. Produce a conversion manifest, semantic diff, ATC result, tests, assumptions, and review status in the case folder.
- Governed path: a module, high-risk business rule, multi-object dependency, direct database access, unreleased API, or incomplete regression coverage. Use work orders, explicit traceability rows, approvals, and the optional DuckDB projection.

Do not force every case through the full database workflow. Promote a fast-path case when scope or risk grows.

## Module Rules

Treat a large module as one parent case with multiple object work items. Do not duplicate a shared business rule for every object. Link the rule to all affected objects and validate both object-level behavior and end-to-end module scenarios.

Sequence work orders by dependency and business boundary, not by source-file order. Typical phases are inventory, standard replacement, retained custom rule, configuration/integration, regression, and retirement.

# Migration Traceability Store

This local DuckDB database keeps the review chain for a migration case intact:

`business requirement -> source finding -> target decision -> refactor change -> validation scenario/result -> release package`

The model deliberately separates:

- `evidence_items`: what was observed, where it came from, whether it is confirmed or missing, and confidence.
- `traceability_rows`: the reviewable path for each business requirement.
- `validation_results`: the actual observed outcome, not only the expected outcome.
- `v_case_quality`: the case-level quality signal derived from failed tests, missing evidence, incomplete traces, and confidence.

## Create the sample database

From the repository root:

```sh
duckdb data/refactory.duckdb < db/schema.sql
duckdb data/refactory.duckdb < db/seed.sql
```

## Review queries

```sql
SELECT * FROM v_traceability_matrix WHERE case_id = 'SD-0142';

SELECT * FROM v_case_quality WHERE case_id = 'SD-0142';

SELECT requirement_id, requirement, validation_result, release_status, trace_status, confidence
FROM v_traceability_matrix
WHERE case_id = 'SD-0142'
  AND (validation_result = 'fail' OR trace_status IN ('blocked', 'partial'));
```

The seeded case is intentionally `blocked`: five validation scenarios pass, `CFG-05` fails, and the release package cannot be promoted until sales organization 2000 is corrected or re-approved.

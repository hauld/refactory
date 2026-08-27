# SQL Tracking and Reporting

Use DuckDB as an optional reporting projection, not as the execution contract. The case folder remains authoritative for source snapshots, tool output, generated changes, and validation attachments.

## Projection Rules

1. Create or update the workspace and module context before projecting cases. The current sample schema is case-centric; add `workspace_id` and `module_id` to the reporting layer when enabling multi-module dashboards.
2. Upsert one `artifacts` row for each reviewable file. Keep the file path and content hash so database rows can be reconciled with the case folder.
3. Store observations in `evidence_items` with source reference, collector, timestamp, status, and confidence. Do not replace missing evidence with a guessed value.
4. Store expected behavior in `validation_scenarios` and observed behavior in `validation_results`.
5. Maintain one `traceability_rows` row per requirement-to-change path. Link supporting evidence with `traceability_evidence`.
6. Rebuild or refresh the database after a stage review, then use the views for reporting. Never edit a generated result only in DuckDB.

## Useful Review Reports

Case quality:

```sql
SELECT *
FROM v_case_quality
WHERE case_id = :case_id;
```

Incomplete or failed business paths:

```sql
SELECT case_id, trace_id, requirement_id, requirement,
       validation_result, trace_status, confidence, release_status
FROM v_traceability_matrix
WHERE case_id = :case_id
  AND (trace_status <> 'complete'
       OR validation_result IN ('fail', 'blocked', 'not-run'))
ORDER BY confidence, trace_id;
```

Open release blockers:

```sql
SELECT t.trace_id, t.requirement_id, t.requirement,
       t.validation_result, t.validation_reason,
       r.risk_id, r.title AS risk, r.severity, r.status AS risk_status,
       rp.release_id, rp.status AS release_status
FROM v_traceability_matrix t
LEFT JOIN risks r
  ON r.case_id = t.case_id AND r.requirement_id = t.requirement_id
LEFT JOIN release_packages rp
  ON rp.release_id = t.release_id
WHERE t.case_id = :case_id
  AND (t.validation_result IN ('fail', 'blocked')
       OR t.trace_status IN ('blocked', 'partial')
       OR r.status = 'open');
```

Cross-case portfolio view:

```sql
SELECT case_id, case_status, quality_status,
       trace_rows, complete_rows, blocked_or_partial_rows,
       passed_validations, failed_validations,
       missing_evidence_items, lowest_trace_confidence
FROM v_case_quality
ORDER BY CASE quality_status
  WHEN 'blocked' THEN 1
  WHEN 'not-ready' THEN 2
  WHEN 'evidence-gap' THEN 3
  ELSE 4
END, case_id;
```

## Governance Boundary

The database answers: what is open, what is linked, what failed, and what is releasable? It does not decide business intent, invent target architecture, or replace source-controlled artifacts. For a one-object fast path, skip the database and keep the same IDs in the case artifacts.

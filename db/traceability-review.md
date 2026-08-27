# JSON Output Review

The existing stage JSON files are useful handoff artifacts, but they have four traceability gaps:

1. **Cross-stage IDs are implicit.** `BR-01` to `BR-03` are reused in the intent and validation files, but findings, target decisions, changes, and release objects do not have a common relationship record.
2. **Evidence is free-form.** Values such as `runtime-profile`, `credit-control-review`, and `s4-target-catalog` are strings rather than records with source, status, confidence, owner, and timestamp.
3. **Expected and observed results are separated.** `test-scenarios.json` has expected results while `validation-results.json` has pass/fail, but the database should retain both and connect them to the requirement being tested.
4. **Release readiness is hard to derive.** The current files state that `CFG-05` blocks release, but a reviewer needs one query to see the failed result, the affected requirement, the target configuration, the open risk, and the blocked transport.

The DuckDB model addresses this with `traceability_rows`, `traceability_evidence`, `validation_results`, `risks`, and the `v_case_quality` view. This gives reviewers a single matrix while preserving the original JSON and Markdown artifacts as source records.

For `SD-0142`, the expected quality result is:

- `quality_status`: `blocked`
- `passed_validations`: 5
- `failed_validations`: 1
- blocked trace: `TR-005` / requirement `CFG-05`
- lowest confidence: 35
- release status: `blocked`

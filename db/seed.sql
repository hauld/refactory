INSERT INTO migration_cases VALUES
('SD-0142', 'ZSD_CREDIT_RELEASE', 'PROG', 'ZSD_LEGACY', 'Order to Cash / Credit Release', 'SD Platform Team', 'Credit Control', 'High runtime usage and S/4 readiness findings on classic credit management access', 'blocked', '2026-08-18T09:00:00Z', '2026-08-26T09:00:00Z');

INSERT INTO artifacts (artifact_id, case_id, stage_id, artifact_type, path, produced_by, created_at) VALUES
('A-0101', 'SD-0142', '01-case', 'case-summary', '01-case/case-summary.json', 'migration-case-discovery', '2026-08-18T09:00:00Z'),
('A-0201', 'SD-0142', '02-code-intelligence', 'source', '02-code-intelligence/source.abap', 'abap-code-intelligence', '2026-08-19T10:00:00Z'),
('A-0202', 'SD-0142', '02-code-intelligence', 'dependency-graph', '02-code-intelligence/dependency-graph.json', 'abap-code-intelligence', '2026-08-19T10:00:00Z'),
('A-0203', 'SD-0142', '02-code-intelligence', 'findings', '02-code-intelligence/findings.json', 'abap-code-intelligence', '2026-08-19T10:00:00Z'),
('A-0204', 'SD-0142', '02-code-intelligence', 'runtime-profile', '02-code-intelligence/runtime-profile.json', 'abap-code-intelligence', '2026-08-19T10:00:00Z'),
('A-0301', 'SD-0142', '03-intent', 'intent-map', '03-intent/intent-map.json', 'business-intent-separation', '2026-08-20T10:00:00Z'),
('A-0401', 'SD-0142', '04-target', 'target-design', '04-target/target-design.json', 's4-target-architecture', '2026-08-21T10:00:00Z'),
('A-0501', 'SD-0142', '05-refactor', 'semantic-diff', '05-refactor/semantic-diff.diff', 'abap-refactor-generation', '2026-08-22T10:00:00Z'),
('A-0502', 'SD-0142', '05-refactor', 'config-changes', '05-refactor/config-changes.json', 'abap-refactor-generation', '2026-08-22T10:00:00Z'),
('A-0601', 'SD-0142', '06-validation', 'test-scenarios', '06-validation/test-scenarios.json', 'abap-migration-validation', '2026-08-25T10:00:00Z'),
('A-0602', 'SD-0142', '06-validation', 'validation-results', '06-validation/validation-results.json', 'abap-migration-validation', '2026-08-25T15:00:00Z'),
('A-0701', 'SD-0142', '07-release', 'transport-request', '07-release/transport-request.json', 'migration-release-evidence', '2026-08-26T09:00:00Z'),
('A-0702', 'SD-0142', '07-release', 'risk-register', '07-release/risk-register.md', 'migration-release-evidence', '2026-08-26T09:00:00Z'),
('A-0703', 'SD-0142', '07-release', 'traceability-matrix', '07-release/traceability-matrix.json', 'migration-release-evidence', '2026-08-26T09:00:00Z');

INSERT INTO evidence_items (evidence_id, case_id, artifact_id, evidence_kind, title, source_ref, status, confidence, collected_at, collected_by, notes) VALUES
('E-001', 'SD-0142', 'A-0201', 'source', 'Threshold check in source', 'source.abap:8', 'confirmed', 98, '2026-08-19T10:00:00Z', 'ABAP lead', 'The 250000 threshold is directly visible in source.'),
('E-002', 'SD-0142', 'A-0203', 'atc', 'Direct KNKK access finding', 'F-001', 'confirmed', 99, '2026-08-19T10:00:00Z', 'ATC', 'P1 readiness finding.'),
('E-003', 'SD-0142', 'A-0204', 'runtime', 'Production usage profile', 'ST12-2026-08-18; SAT-2026-08-19', 'confirmed', 92, '2026-08-19T10:00:00Z', 'Performance analyst', '18,700 monthly executions and four top callers.'),
('E-004', 'SD-0142', NULL, 'business-review', 'Credit Control confirms high-value routing', 'credit-control-review', 'confirmed', 90, '2026-08-20T09:00:00Z', 'Credit Control', 'BR-01 and BR-02 approved.'),
('E-005', 'SD-0142', 'A-0301', 'business-review', 'Standard ownership of credit blocking', 'BR-03', 'confirmed', 88, '2026-08-20T10:00:00Z', 'Credit Control', 'S/4 Credit Management remains system of record.'),
('E-006', 'SD-0142', 'A-0401', 'target-catalog', 'Released target API and BAdI', 'API_CREDIT_ACCOUNT_SRV; BAdI SD_SLS_CHECK_BEFORE_SAVE', 'confirmed', 86, '2026-08-21T10:00:00Z', 'S/4 architect', 'Target availability checked for the pilot release.'),
('E-007', 'SD-0142', 'A-0501', 'change-basis', 'Semantic diff removes obsolete mechanics', 'semantic-diff.diff', 'confirmed', 96, '2026-08-22T10:00:00Z', 'ABAP lead', 'KNKK read and classic function call are removed.'),
('E-008', 'SD-0142', 'A-0502', 'configuration', 'Sales org 2000 mapping unresolved', 'config-changes.json:salesOrg=2000', 'missing', 35, '2026-08-22T10:00:00Z', 'Functional consultant', 'Source expects CREDIT_B; target currently maps CREDIT_A.'),
('E-009', 'SD-0142', 'A-0602', 'test', 'Validation run 2026-08-25', 'validation-results.json', 'confirmed', 97, '2026-08-25T15:00:00Z', 'QA lead', 'Five scenarios pass and CFG-05 fails.'),
('E-010', 'SD-0142', 'A-0701', 'release', 'Transport is blocked', 'transport-request.json', 'confirmed', 99, '2026-08-26T09:00:00Z', 'Release manager', 'No transport number is created while CFG-05 fails.');

INSERT INTO business_requirements VALUES
('BR-01', 'SD-0142', 'business-rule', 'Healthy-credit orders below 250k release automatically', 'Credit Control', 'approved', 'high'),
('BR-02', 'SD-0142', 'business-rule', 'Orders above 250k require approval routing before release', 'Credit Control', 'approved', 'critical'),
('BR-03', 'SD-0142', 'business-rule', 'Credit-blocked orders remain blocked by standard S/4 Credit Management', 'Credit Control', 'standard-owned', 'critical'),
('CFG-05', 'SD-0142', 'configuration', 'Sales org 2000 routes to approval group CREDIT_B', 'Credit Control', 'needs-confirmation', 'high'),
('NEW-06', 'SD-0142', 'safety-fallback', 'Missing approval configuration results in a safe fallback', 'SD Platform Team', 'approved', 'high');

INSERT INTO findings VALUES
('F-001', 'SD-0142', 'ZSD_CREDIT_RELEASE', 'P1', 'Direct KNKK access is obsolete', 2, 'Remove direct read and delegate credit exposure to S/4 Credit Management', 'remove'),
('F-002', 'SD-0142', 'ZSD_CREDIT_RELEASE', 'P1', 'Credit calculation duplicates S/4 standard', 6, 'Do not port exposure calculation', 'remove'),
('F-003', 'SD-0142', 'ZSD_CREDIT_RELEASE', 'KEEP', 'Approval threshold is custom business intent', 8, 'Preserve as thin approval-routing rule', 'keep');

INSERT INTO target_decisions VALUES
('TD-01', 'SD-0142', 'standard-capability', 'S/4HANA Credit Management', 'adopt', 'Delegate credit exposure and credit-block behavior to standard capability.', 88, 'S/4 architect'),
('TD-02', 'SD-0142', 'extension-point', 'BAdI SD_SLS_CHECK_BEFORE_SAVE', 'implement', 'Place the retained approval-routing rule at a released save extension point.', 84, 'S/4 architect'),
('TD-03', 'SD-0142', 'configuration', 'Approval group mapping by sales organization', 'implement', 'Move routing data from ZCREDIT_ROUTE to maintainable configuration.', 72, 'Functional consultant'),
('TD-04', 'SD-0142', 'retirement', 'KNKK, ZCREDIT_ROUTE, Z_SEND_APPROVAL', 'retire', 'Remove obsolete persistence and notification implementation after replacement is confirmed.', 80, 'ABAP lead');

INSERT INTO refactor_changes VALUES
('RC-01', 'SD-0142', 'remove', 'KNKK / SD_ORDER_CREDIT_CHECK', 'Remove direct classic credit read, exposure calculation, and classic function-module call.', '05-refactor/semantic-diff.diff', 'validated'),
('RC-02', 'SD-0142', 'add', 'ZCL_SD_RELEASE_RULE', 'Retain the 250k high-value approval-routing rule as a thin class.', '05-refactor/target-skeleton.abap', 'validated'),
('RC-03', 'SD-0142', 'configuration', 'Approval routing configuration', 'Replace ZCREDIT_ROUTE with maintainable configuration by sales organization.', '05-refactor/config-changes.json', 'blocked'),
('RC-04', 'SD-0142', 'remove', 'Z_SEND_APPROVAL', 'Retire custom notification function after workflow/event replacement is confirmed.', '03-intent/retire-candidates.md', 'reviewed');

INSERT INTO validation_scenarios VALUES
('BR-01-S1', 'SD-0142', 'BR-01', 'Order 100k, healthy credit', 'auto-release', 'business'),
('BR-02-S1', 'SD-0142', 'BR-02', 'Order 300k, healthy credit', 'approval-required', 'business'),
('BR-03-S1', 'SD-0142', 'BR-03', 'Order 50k, credit blocked', 'credit-block', 'business'),
('BR-04-S1', 'SD-0142', 'BR-02', 'Order 300k plus credit blocked', 'block-and-approval', 'regression'),
('CFG-05-S1', 'SD-0142', 'CFG-05', 'Sales org 2000 routes to Group B', 'CREDIT_B', 'configuration'),
('NEW-06-S1', 'SD-0142', 'NEW-06', 'Missing approval config', 'safe-fallback', 'negative');

INSERT INTO validation_results (validation_result_id, scenario_id, run_id, result, observed_result, evidence_id, executed_at, executed_by, reason) VALUES
('VR-01', 'BR-01-S1', 'RUN-2026-08-25-01', 'pass', 'auto-release', 'E-009', '2026-08-25T15:00:00Z', 'QA lead', NULL),
('VR-02', 'BR-02-S1', 'RUN-2026-08-25-01', 'pass', 'approval-required', 'E-009', '2026-08-25T15:05:00Z', 'QA lead', NULL),
('VR-03', 'BR-03-S1', 'RUN-2026-08-25-01', 'pass', 'credit-block', 'E-009', '2026-08-25T15:10:00Z', 'QA lead', NULL),
('VR-04', 'BR-04-S1', 'RUN-2026-08-25-01', 'pass', 'block-and-approval', 'E-009', '2026-08-25T15:15:00Z', 'QA lead', NULL),
('VR-05', 'CFG-05-S1', 'RUN-2026-08-25-01', 'fail', 'CREDIT_A', 'E-009', '2026-08-25T15:20:00Z', 'QA lead', 'Target config maps sales org 2000 to CREDIT_A; expected CREDIT_B.'),
('VR-06', 'NEW-06-S1', 'RUN-2026-08-25-01', 'pass', 'safe-fallback', 'E-009', '2026-08-25T15:25:00Z', 'QA lead', NULL);

INSERT INTO release_packages VALUES
('REL-0142', 'SD-0142', NULL, 'blocked', 'Preserve high-value approval routing and delegate credit behavior to S/4 standard.', '07-release/rollback-plan.md', 'high', NULL, NULL);

INSERT INTO risks VALUES
('R-001', 'SD-0142', 'CFG-05', 'Sales org 2000 routes to wrong approval group', 'high', 'open', 'Resolve CFG-05 before release.'),
('R-002', 'SD-0142', 'BR-02', 'Batch release caller has different lifecycle', 'medium', 'open', 'Add regression trace for ZSD_BATCH_RELEASE.'),
('R-003', 'SD-0142', 'BR-02', 'Workflow replacement differs from Z_SEND_APPROVAL', 'medium', 'open', 'Confirm notification recipients with Credit Control.');

INSERT INTO traceability_rows VALUES
('TR-001', 'SD-0142', 'BR-01', 'F-003', 'TD-02', 'RC-02', 'BR-01-S1', 'VR-01', 'REL-0142', 'complete', 91, 'Business outcome, target rule, and test are linked.'),
('TR-002', 'SD-0142', 'BR-02', 'F-003', 'TD-02', 'RC-02', 'BR-02-S1', 'VR-02', 'REL-0142', 'complete', 94, 'Threshold behavior is source-confirmed and business-approved.'),
('TR-003', 'SD-0142', 'BR-03', 'F-001', 'TD-01', 'RC-01', 'BR-03-S1', 'VR-03', 'REL-0142', 'complete', 88, 'Standard ownership is confirmed; source mechanics are retired.'),
('TR-004', 'SD-0142', 'BR-02', 'F-003', 'TD-03', 'RC-03', 'BR-04-S1', 'VR-04', 'REL-0142', 'partial', 76, 'Approval routing passes in the combined scenario, but config coverage remains incomplete.'),
('TR-005', 'SD-0142', 'CFG-05', NULL, 'TD-03', 'RC-03', 'CFG-05-S1', 'VR-05', 'REL-0142', 'blocked', 35, 'Release blocker: expected CREDIT_B, observed CREDIT_A.'),
('TR-006', 'SD-0142', 'NEW-06', NULL, 'TD-03', 'RC-03', 'NEW-06-S1', 'VR-06', 'REL-0142', 'complete', 82, 'Safe fallback is validated; configuration completeness is still under review.');

INSERT INTO traceability_evidence VALUES
('TR-001', 'E-001', 'source-basis'), ('TR-001', 'E-004', 'business-confirmation'), ('TR-001', 'E-009', 'validation-proof'),
('TR-002', 'E-001', 'source-basis'), ('TR-002', 'E-004', 'business-confirmation'), ('TR-002', 'E-007', 'change-basis'), ('TR-002', 'E-009', 'validation-proof'),
('TR-003', 'E-002', 'source-basis'), ('TR-003', 'E-005', 'business-confirmation'), ('TR-003', 'E-006', 'target-basis'), ('TR-003', 'E-007', 'change-basis'), ('TR-003', 'E-009', 'validation-proof'),
('TR-004', 'E-004', 'business-confirmation'), ('TR-004', 'E-006', 'target-basis'), ('TR-004', 'E-009', 'validation-proof'),
('TR-005', 'E-008', 'change-basis'), ('TR-005', 'E-009', 'validation-proof'), ('TR-005', 'E-010', 'release-proof'),
('TR-006', 'E-008', 'change-basis'), ('TR-006', 'E-009', 'validation-proof');

INSERT INTO approvals VALUES
('APR-001', 'SD-0142', 'TR-001', 'business-intent', 'Credit Control', 'approved', 'BR-01 confirmed.', '2026-08-20T09:00:00Z'),
('APR-002', 'SD-0142', 'TR-002', 'business-intent', 'Credit Control', 'approved', 'BR-02 confirmed.', '2026-08-20T09:00:00Z'),
('APR-003', 'SD-0142', 'TR-003', 'target-design', 'S/4 Architect', 'approved', 'Standard credit ownership and released extension selected.', '2026-08-21T13:00:00Z'),
('APR-004', 'SD-0142', 'TR-005', 'release', 'Release Manager', 'rejected', 'CFG-05 failure blocks transport.', '2026-08-26T09:00:00Z');

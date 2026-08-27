CREATE TABLE IF NOT EXISTS migration_cases (
  case_id TEXT PRIMARY KEY,
  object_name TEXT NOT NULL,
  object_type TEXT NOT NULL,
  package_name TEXT,
  business_process TEXT NOT NULL,
  owner TEXT NOT NULL,
  business_owner TEXT NOT NULL,
  selection_reason TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('open', 'discovery', 'intent-approved', 'target-approved', 'validation', 'blocked', 'released', 'closed')),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS artifacts (
  artifact_id TEXT PRIMARY KEY,
  case_id TEXT NOT NULL REFERENCES migration_cases(case_id),
  stage_id TEXT NOT NULL,
  artifact_type TEXT NOT NULL,
  path TEXT NOT NULL,
  content_hash TEXT,
  produced_by TEXT,
  status TEXT NOT NULL DEFAULT 'current' CHECK (status IN ('current', 'superseded', 'missing')),
  created_at TEXT NOT NULL,
  UNIQUE(case_id, path)
);

CREATE TABLE IF NOT EXISTS evidence_items (
  evidence_id TEXT PRIMARY KEY,
  case_id TEXT NOT NULL REFERENCES migration_cases(case_id),
  artifact_id TEXT REFERENCES artifacts(artifact_id),
  evidence_kind TEXT NOT NULL CHECK (evidence_kind IN ('source', 'dependency', 'usage', 'runtime', 'atc', 'business-review', 'target-catalog', 'test', 'configuration', 'change-basis', 'release')),
  title TEXT NOT NULL,
  source_ref TEXT,
  status TEXT NOT NULL CHECK (status IN ('confirmed', 'inferred', 'missing', 'contradicted')),
  confidence INTEGER NOT NULL CHECK (confidence BETWEEN 0 AND 100),
  collected_at TEXT,
  collected_by TEXT,
  notes TEXT
);

CREATE TABLE IF NOT EXISTS business_requirements (
  requirement_id TEXT PRIMARY KEY,
  case_id TEXT NOT NULL REFERENCES migration_cases(case_id),
  requirement_type TEXT NOT NULL CHECK (requirement_type IN ('business-rule', 'configuration', 'safety-fallback', 'non-functional')),
  statement TEXT NOT NULL,
  owner TEXT,
  status TEXT NOT NULL CHECK (status IN ('proposed', 'approved', 'standard-owned', 'needs-confirmation', 'rejected')),
  priority TEXT NOT NULL DEFAULT 'medium' CHECK (priority IN ('critical', 'high', 'medium', 'low'))
);

CREATE TABLE IF NOT EXISTS findings (
  finding_id TEXT PRIMARY KEY,
  case_id TEXT NOT NULL REFERENCES migration_cases(case_id),
  object_name TEXT NOT NULL,
  severity TEXT NOT NULL,
  title TEXT NOT NULL,
  source_line INTEGER,
  recommendation TEXT NOT NULL,
  disposition TEXT NOT NULL CHECK (disposition IN ('keep', 'replace', 'remove', 'review', 'accepted-risk'))
);

CREATE TABLE IF NOT EXISTS target_decisions (
  target_decision_id TEXT PRIMARY KEY,
  case_id TEXT NOT NULL REFERENCES migration_cases(case_id),
  decision_type TEXT NOT NULL CHECK (decision_type IN ('standard-capability', 'released-api', 'extension-point', 'custom-rule', 'configuration', 'side-by-side', 'retirement')),
  target_name TEXT NOT NULL,
  decision TEXT NOT NULL CHECK (decision IN ('adopt', 'implement', 'retain', 'retire', 'defer', 'reject')),
  rationale TEXT NOT NULL,
  confidence INTEGER NOT NULL CHECK (confidence BETWEEN 0 AND 100),
  owner TEXT
);

CREATE TABLE IF NOT EXISTS refactor_changes (
  change_id TEXT PRIMARY KEY,
  case_id TEXT NOT NULL REFERENCES migration_cases(case_id),
  change_type TEXT NOT NULL CHECK (change_type IN ('add', 'modify', 'remove', 'configuration', 'transport')),
  target_name TEXT NOT NULL,
  description TEXT NOT NULL,
  patch_ref TEXT,
  status TEXT NOT NULL CHECK (status IN ('proposed', 'generated', 'reviewed', 'validated', 'blocked', 'released'))
);

CREATE TABLE IF NOT EXISTS validation_scenarios (
  scenario_id TEXT PRIMARY KEY,
  case_id TEXT NOT NULL REFERENCES migration_cases(case_id),
  requirement_id TEXT REFERENCES business_requirements(requirement_id),
  name TEXT NOT NULL,
  expected_result TEXT NOT NULL,
  scenario_type TEXT NOT NULL CHECK (scenario_type IN ('business', 'configuration', 'regression', 'negative', 'performance'))
);

CREATE TABLE IF NOT EXISTS validation_results (
  validation_result_id TEXT PRIMARY KEY,
  scenario_id TEXT NOT NULL REFERENCES validation_scenarios(scenario_id),
  run_id TEXT NOT NULL,
  result TEXT NOT NULL CHECK (result IN ('pass', 'fail', 'blocked', 'not-run')),
  observed_result TEXT,
  evidence_id TEXT REFERENCES evidence_items(evidence_id),
  executed_at TEXT,
  executed_by TEXT,
  reason TEXT
);

CREATE TABLE IF NOT EXISTS release_packages (
  release_id TEXT PRIMARY KEY,
  case_id TEXT NOT NULL REFERENCES migration_cases(case_id),
  transport_id TEXT,
  status TEXT NOT NULL CHECK (status IN ('draft', 'ready', 'blocked', 'released', 'rolled-back')),
  rationale TEXT NOT NULL,
  rollback_ref TEXT,
  risk_level TEXT NOT NULL CHECK (risk_level IN ('low', 'medium', 'high', 'critical')),
  approved_by TEXT,
  released_at TEXT
);

CREATE TABLE IF NOT EXISTS risks (
  risk_id TEXT PRIMARY KEY,
  case_id TEXT NOT NULL REFERENCES migration_cases(case_id),
  requirement_id TEXT REFERENCES business_requirements(requirement_id),
  title TEXT NOT NULL,
  severity TEXT NOT NULL CHECK (severity IN ('low', 'medium', 'high', 'critical')),
  status TEXT NOT NULL CHECK (status IN ('open', 'mitigated', 'accepted', 'closed')),
  mitigation TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS traceability_rows (
  trace_id TEXT PRIMARY KEY,
  case_id TEXT NOT NULL REFERENCES migration_cases(case_id),
  requirement_id TEXT NOT NULL REFERENCES business_requirements(requirement_id),
  finding_id TEXT REFERENCES findings(finding_id),
  target_decision_id TEXT REFERENCES target_decisions(target_decision_id),
  change_id TEXT REFERENCES refactor_changes(change_id),
  scenario_id TEXT REFERENCES validation_scenarios(scenario_id),
  validation_result_id TEXT REFERENCES validation_results(validation_result_id),
  release_id TEXT REFERENCES release_packages(release_id),
  trace_status TEXT NOT NULL CHECK (trace_status IN ('complete', 'partial', 'blocked', 'not-applicable')),
  confidence INTEGER NOT NULL CHECK (confidence BETWEEN 0 AND 100),
  reviewer_note TEXT
);

CREATE TABLE IF NOT EXISTS traceability_evidence (
  trace_id TEXT NOT NULL REFERENCES traceability_rows(trace_id),
  evidence_id TEXT NOT NULL REFERENCES evidence_items(evidence_id),
  role TEXT NOT NULL CHECK (role IN ('source-basis', 'business-confirmation', 'target-basis', 'change-basis', 'validation-proof', 'release-proof')),
  PRIMARY KEY (trace_id, evidence_id, role)
);

CREATE TABLE IF NOT EXISTS approvals (
  approval_id TEXT PRIMARY KEY,
  case_id TEXT NOT NULL REFERENCES migration_cases(case_id),
  trace_id TEXT REFERENCES traceability_rows(trace_id),
  approval_type TEXT NOT NULL CHECK (approval_type IN ('business-intent', 'target-design', 'validation', 'release')),
  approver TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('pending', 'approved', 'rejected')),
  comment TEXT,
  decided_at TEXT
);

CREATE INDEX IF NOT EXISTS idx_artifacts_case_stage ON artifacts(case_id, stage_id);
CREATE INDEX IF NOT EXISTS idx_evidence_case_status ON evidence_items(case_id, status);
CREATE INDEX IF NOT EXISTS idx_trace_case_status ON traceability_rows(case_id, trace_status);
CREATE INDEX IF NOT EXISTS idx_validation_scenario ON validation_results(scenario_id);

CREATE VIEW IF NOT EXISTS v_traceability_matrix AS
SELECT
  t.case_id,
  t.trace_id,
  r.requirement_id,
  r.requirement_type,
  r.statement AS requirement,
  r.status AS requirement_status,
  f.finding_id,
  f.title AS finding,
  td.target_decision_id,
  td.target_name,
  td.decision AS target_decision,
  c.change_id,
  c.target_name AS changed_object,
  c.status AS change_status,
  s.scenario_id,
  s.name AS validation_scenario,
  vr.result AS validation_result,
  vr.reason AS validation_reason,
  rp.status AS release_status,
  t.trace_status,
  t.confidence,
  t.reviewer_note
FROM traceability_rows t
JOIN business_requirements r ON r.requirement_id = t.requirement_id
LEFT JOIN findings f ON f.finding_id = t.finding_id
LEFT JOIN target_decisions td ON td.target_decision_id = t.target_decision_id
LEFT JOIN refactor_changes c ON c.change_id = t.change_id
LEFT JOIN validation_scenarios s ON s.scenario_id = t.scenario_id
LEFT JOIN validation_results vr ON vr.validation_result_id = t.validation_result_id
LEFT JOIN release_packages rp ON rp.release_id = t.release_id;

DROP VIEW IF EXISTS v_case_quality;
CREATE VIEW v_case_quality AS
SELECT
  c.case_id,
  c.status AS case_status,
  COALESCE(t.trace_rows, 0) AS trace_rows,
  COALESCE(t.complete_rows, 0) AS complete_rows,
  COALESCE(t.blocked_or_partial_rows, 0) AS blocked_or_partial_rows,
  COALESCE(v.passed_validations, 0) AS passed_validations,
  COALESCE(v.failed_validations, 0) AS failed_validations,
  COALESCE(e.missing_evidence_items, 0) AS missing_evidence_items,
  t.lowest_trace_confidence,
  CASE
    WHEN COALESCE(t.blocked_or_partial_rows, 0) > 0 THEN 'blocked'
    WHEN COALESCE(v.failed_validations, 0) > 0 THEN 'not-ready'
    WHEN COALESCE(e.missing_evidence_items, 0) > 0 THEN 'evidence-gap'
    ELSE 'ready-for-review'
  END AS quality_status
FROM migration_cases c
LEFT JOIN (
  SELECT case_id,
    COUNT(*) AS trace_rows,
    SUM(CASE WHEN trace_status = 'complete' THEN 1 ELSE 0 END) AS complete_rows,
    SUM(CASE WHEN trace_status IN ('blocked', 'partial') THEN 1 ELSE 0 END) AS blocked_or_partial_rows,
    MIN(confidence) AS lowest_trace_confidence
  FROM traceability_rows
  GROUP BY case_id
) t ON t.case_id = c.case_id
LEFT JOIN (
  SELECT tr.case_id,
    SUM(CASE WHEN vr.result = 'pass' THEN 1 ELSE 0 END) AS passed_validations,
    SUM(CASE WHEN vr.result = 'fail' THEN 1 ELSE 0 END) AS failed_validations
  FROM traceability_rows tr
  LEFT JOIN validation_results vr ON vr.validation_result_id = tr.validation_result_id
  GROUP BY tr.case_id
) v ON v.case_id = c.case_id
LEFT JOIN (
  SELECT case_id, COUNT(*) AS missing_evidence_items
  FROM evidence_items
  WHERE status = 'missing'
  GROUP BY case_id
) e ON e.case_id = c.case_id;

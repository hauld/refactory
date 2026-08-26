• For SAP, the refactor factory becomes a Clean Core and S/4HANA modernization factory.

  SAP-specific implementation:

   Factory capability    SAP implementation
  ━━━━━━━━━━━━━━━━━━━━  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Case intake           SAP object, package, owner, business process, usage, incidents, modification history
  ────────────────────  ───────────────────────────────────────────────────────────────────────────────────────────────────────────────────
   Source discovery      ADT, ABAP repository, where-used, relation explorer, CDS/RAP metadata
  ────────────────────  ───────────────────────────────────────────────────────────────────────────────────────────────────────────────────
   Runtime evidence      SAT/ST12, SQL trace, SQL Monitor, workload statistics, production usage
  ────────────────────  ───────────────────────────────────────────────────────────────────────────────────────────────────────────────────
   Quality analysis      ATC, Code Inspector, Extended Program Check, security checks, test coverage
  ────────────────────  ───────────────────────────────────────────────────────────────────────────────────────────────────────────────────
   Intent extraction     Business rules, validations, approvals, pricing logic, authorization behavior
  ────────────────────  ───────────────────────────────────────────────────────────────────────────────────────────────────────────────────
   Target design         Released APIs, CDS views, BAdIs, RAP, key-user extensibility, developer extensibility, BTP side-by-side extension
  ────────────────────  ───────────────────────────────────────────────────────────────────────────────────────────────────────────────────
   Refactoring           ABAP patches, CDS changes, API substitutions, configuration changes, transport objects
  ────────────────────  ───────────────────────────────────────────────────────────────────────────────────────────────────────────────────
   Validation            ATC, ABAP Unit, integration tests, business scenarios, performance traces, regression comparison
  ────────────────────  ───────────────────────────────────────────────────────────────────────────────────────────────────────────────────
   Release               Transport request, release notes, risk, rollback, removed custom objects, evidence package

  ADT is the natural developer entry point because it supports repository access, source editing, activation, testing, where-used analysis, version comparison, and
  ABAP development across modern SAP scenarios. citeturn0search2turn0search5

  A SAP refactor case could look like:

  Case: Z_CREDIT_CHECK
  Business purpose: block high-risk sales orders
  Current evidence:
  - Direct table access
  - Custom credit calculation
  - 18,700 monthly executions
  - 12 ATC findings
  - 4 production-critical callers

  Target decision:
  - Use standard S/4HANA credit capability where possible
  - Replace unreleased dependencies with released APIs
  - Move remaining rule into a governed extension point
  - Preserve approval and blocking behavior

  Generated outputs:
  - Target design
  - ABAP/CDS patch
  - ATC remediation
  - ABAP Unit and scenario tests
  - Transport contents
  - Rollback plan

  The SAP-specific autonomy levels would be:

  - L1 Assist: summarize ABAP objects, ATC findings, callers, tables, APIs, and traces.
  - L2 Recommend: identify obsolete code, clean-core violations, released API alternatives, and extension options.
  - L3 Generate: create ABAP/CDS/RAP changes, tests, configuration proposals, and transport candidates.
  - L4 Validate: activate code, run ATC and ABAP Unit, execute scenarios, compare traces, and revise failed patches.
  - L5 Governed execution: automatically refactor approved patterns such as obsolete API replacement, unused-code removal, interface extraction, or test generation.

  The key SAP control is that the LLM must not decide purely from source code. It needs four evidence types:

  1. Technical evidence: source, dependencies, ATC, SQL, runtime traces.
  2. Business evidence: process owner, business rule, scenario, expected outcome.
  3. Target evidence: released API, BAdI, CDS, RAP, configuration, or BTP extension option.
  4. Release evidence: tests, transport, risk, rollback, and approval.

  ATC is especially important because SAP positions it for governing custom code, API usage, enhancements, and clean-core compliance.

  So the SAP workbench is not simply an ABAP code generator. It is a case-based decision and evidence system that can eventually automate low-risk refactoring while
  keeping architecture, business behavior, clean-core exceptions, and production release decisions human-governed.
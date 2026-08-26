• A general software refactor factory can work as a governed pipeline around any repository, language, or runtime.
 
  The core flow is:
 
  1. Open a refactor case
      - Select a service, module, application, or technical debt item.
      - Capture owner, business purpose, usage, incidents, risk, and reason for review.
 
  2. Build system understanding
      - Connect to Git, build tools, issue trackers, observability, dependency scanners, databases, and API catalogs.
      - Map callers, dependencies, data access, configuration, deployment paths, runtime traces, and test coverage.

  3. Separate intent from implementation
      - Identify behavior that must remain.
      - Distinguish obsolete mechanics, duplicated logic, accidental coupling, and undocumented assumptions.
      - Produce a behavior contract and list of invariants.

  4. Explore target options
      - Compare refactor-in-place, modularization, platform service adoption, API replacement, database redesign, or strangler migration.
      - Check compatibility, security, performance, operational cost, and team ownership.

  5. Generate a change proposal
        - Create a target design, dependency changes, code patches, test updates, configuration changes, and migration steps.
      - Keep every generated change linked to a requirement or observed behavior.
 
  6. Validate
      - Run compilation, linting, static analysis, unit tests, integration tests, contract tests, performance tests, security scans, and production-like scenarios.
      - Compare before-and-after behavior using traces, metrics, and regression evidence.
 
  7. Release with evidence
      - Create the pull request, change record, rollout plan, rollback plan, risk summary, and removed-code inventory.
      - Require human approval for risk-sensitive decisions.

  The software architecture would typically contain five layers:

  - Connectors: Git, CI/CD, issue trackers, cloud APIs, databases, logs, traces, package registries, feature flags.
  - Analysis tools: parsers, language servers, dependency graphers, call-graph analyzers, security scanners, test coverage, runtime telemetry.
  - Skills: reusable procedures such as “map dependencies,” “infer behavior contract,” “find duplicate logic,” “design API replacement,” and “prepare rollout.”
  - LLM reasoning layer: summarizes evidence, compares options, proposes changes, explains risks, and generates bounded patches.
  - Governance layer: policies, approval gates, audit trail, confidence thresholds, and rollback controls.
The L1–L5 autonomy model generalizes well:
 
  - L1: Assist — summarize code and collect evidence.
  - L2: Recommend — propose refactoring options and identify risks.
  - L3: Generate — create patches and tests in a branch.
  - L4: Validate and iterate — run tools, interpret failures, revise changes, and prepare a merge request.
  - L5: Autonomous execution — execute approved refactor patterns automatically within defined policy boundaries.

  The important design principle is that autonomy should be granted by refactor class and evidence quality, not globally. A formatting cleanup may reach L5. An
  authentication redesign, financial calculation, or distributed data migration should remain human-gated.

  For example, a Java service modernization case could automatically discover high coupling, unused endpoints, duplicate validation, low test coverage, and
  production call paths. The factory would then propose extracting a module, preserve the observed API contract, generate characterization tests, create the patch,
  run the regression suite, and produce a release package showing exactly what changed and why.
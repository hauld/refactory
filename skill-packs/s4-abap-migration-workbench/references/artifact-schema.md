# Artifact Schema

Use these lightweight schemas so each stage can hand off evidence to the next stage.

## case-summary.json

```json
{
  "caseId": "SD-0142",
  "object": "ZSD_CREDIT_RELEASE",
  "objectType": "PROG",
  "businessProcess": "Order to Cash / Credit Release",
  "owner": "SD Platform Team",
  "selectionReason": "High usage and S/4 readiness findings",
  "usage": {
    "monthlyExecutions": 18700,
    "topTransactions": ["VA01", "VA02"]
  }
}
```

## dependency-graph.json

```json
{
  "nodes": [
    {"id": "ZSD_CREDIT_RELEASE", "kind": "custom-code", "decision": "refactor"}
  ],
  "edges": [
    {"from": "ZSD_CREDIT_RELEASE", "to": "KNKK", "kind": "sql-read", "risk": "P1"}
  ]
}
```

## intent-map.json

```json
{
  "businessRules": [
    {
      "id": "BR-02",
      "statement": "Orders above 250k require approval routing",
      "evidence": ["runtime_trace", "consultant_signoff"],
      "status": "approved"
    }
  ],
  "retireDetails": [
    {
      "id": "RET-01",
      "statement": "Direct KNKK exposure calculation",
      "reason": "Covered by S/4 Credit Management"
    }
  ]
}
```

## target-design.json

```json
{
  "recommendedOption": "standard-plus-thin-rule",
  "standardCapabilities": ["S/4HANA Credit Management"],
  "extensionPoints": ["BAdI SD_SLS_CHECK_BEFORE_SAVE"],
  "customObjects": ["ZCL_SD_RELEASE_RULE"],
  "retiredObjects": ["ZCREDIT_ROUTE", "Z_SEND_APPROVAL"]
}
```

## validation-results.json

```json
{
  "summary": {"pass": 7, "fail": 1, "blocked": 0},
  "scenarios": [
    {"id": "BR-02", "name": "High-value order routes for approval", "result": "pass"}
  ]
}
```

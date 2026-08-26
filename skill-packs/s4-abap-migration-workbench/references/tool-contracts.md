# Tool Contracts

These contracts describe the tool layer a workbench can expose to skills. The names are illustrative; adapt them to the actual CLI wrapper.

## ADT Source

`adt.source.get`

Input:

```json
{
  "system": "ECC_DEV",
  "object": "ZSD_CREDIT_RELEASE",
  "objectType": "PROG",
  "includeInactive": false
}
```

Output:

```json
{
  "object": "ZSD_CREDIT_RELEASE",
  "objectType": "PROG",
  "package": "ZSD_LEGACY",
  "source": "...",
  "lastChangedBy": "DEV_USER",
  "lastChangedAt": "2026-08-20T09:10:00Z"
}
```

Possible adapter:

```bash
adt-cli source get --system ECC_DEV --object ZSD_CREDIT_RELEASE --type PROG --format json
```

## Where-Used

`adt.whereUsed.search`

Input:

```json
{
  "system": "ECC_DEV",
  "object": "ZSD_CREDIT_RELEASE",
  "depth": 2
}
```

Output:

```json
{
  "inbound": [
    {"object": "MV45AFZZ", "type": "INCL", "usage": "PERFORM check_credit_release"}
  ],
  "outbound": [
    {"object": "KNKK", "type": "TABL", "usage": "SELECT"},
    {"object": "SD_ORDER_CREDIT_CHECK", "type": "FUGR", "usage": "CALL FUNCTION"}
  ]
}
```

## SQL and Data Access Scan

`abap.sql.scan`

Input:

```json
{
  "sourceObject": "ZSD_CREDIT_RELEASE",
  "source": "..."
}
```

Output:

```json
{
  "reads": [
    {"table": "KNKK", "operation": "SELECT SINGLE", "line": 102}
  ],
  "writes": [],
  "riskFlags": [
    {"id": "S4_OBSOLETE_CREDIT_MODEL", "severity": "P1", "line": 102}
  ]
}
```

## ATC Findings

`adt.atc.run`

Input:

```json
{
  "system": "S4_SANDBOX",
  "objects": ["ZSD_CREDIT_RELEASE"],
  "variant": "S4HANA_READINESS"
}
```

Output:

```json
{
  "summary": {"p1": 4, "p2": 8, "info": 12},
  "findings": [
    {
      "check": "S4HANA_READINESS",
      "severity": "P1",
      "object": "ZSD_CREDIT_RELEASE",
      "line": 102,
      "message": "Direct access to classic credit management table"
    }
  ]
}
```

## Runtime Trace

`runtime.trace.import`

Input:

```json
{
  "caseId": "SD-0142",
  "traceFile": "st12-export.json"
}
```

Output:

```json
{
  "executions": 18700,
  "topCallers": [
    {"object": "VA01", "share": 0.41},
    {"object": "VA02", "share": 0.30}
  ],
  "businessTransactions": ["Create Sales Order", "Change Sales Order"]
}
```

## S/4 Target Catalog

`s4.catalog.search`

Input:

```json
{
  "domain": "Credit Management",
  "legacyObjects": ["KNKK", "SD_ORDER_CREDIT_CHECK"],
  "releaseConstraint": "released-only"
}
```

Output:

```json
{
  "standardCapabilities": ["S/4HANA Credit Management"],
  "releasedApis": ["API_CREDIT_ACCOUNT_SRV"],
  "extensionPoints": ["BAdI SD_SLS_CHECK_BEFORE_SAVE"],
  "notes": ["Do not port classic KNKK exposure logic"]
}
```

## Patch and Transport

`abap.patch.prepare`

Input:

```json
{
  "targetSystem": "S4_DEV",
  "objects": [
    {"name": "ZCL_SD_RELEASE_RULE", "type": "CLAS", "source": "..."}
  ],
  "configChanges": []
}
```

Output:

```json
{
  "patchId": "PATCH-SD-0142-001",
  "diff": "...",
  "objectsCreated": ["ZCL_SD_RELEASE_RULE"],
  "objectsRemoved": ["ZCREDIT_ROUTE"]
}
```

`transport.create`

Input:

```json
{
  "system": "S4_DEV",
  "caseId": "SD-0142",
  "description": "Selective refactor for ZSD_CREDIT_RELEASE",
  "objects": ["ZCL_SD_RELEASE_RULE"]
}
```

Output:

```json
{
  "transport": "S4DK900123",
  "status": "created"
}
```

# Tool Layer Notes

The skills assume the workbench exposes tools rather than direct shell commands. A thin adapter can wrap `adt-cli` and normalize responses to the contracts in `references/tool-contracts.md`.

## Context and State Principle

The file-based case folder is the primary execution state. Store the immutable R/3 or ECC source snapshot, normalized tool results, blueprints, work orders, and validation outputs there. A local DuckDB database is an optional projection for cross-case dashboards, traceability queries, and quality reporting; it is not required for a one-object fast-path refactor.

The agent should be able to resume from a work-order execution folder containing its plan, checklist, context notes, and review log. This keeps execution inspectable without persisting hidden reasoning or requiring a heavyweight orchestration service.

## Minimal Adapter Shape

```ts
type ToolResult<T> = {
  ok: boolean
  data?: T
  error?: {
    code: string
    message: string
    retryable: boolean
  }
}

interface WorkbenchTools {
  adtSourceGet(input: AdtSourceGetInput): Promise<ToolResult<AdtSourceGetOutput>>
  adtWhereUsedSearch(input: WhereUsedInput): Promise<ToolResult<WhereUsedOutput>>
  abapSqlScan(input: SqlScanInput): Promise<ToolResult<SqlScanOutput>>
  atcRun(input: AtcRunInput): Promise<ToolResult<AtcRunOutput>>
  s4CatalogSearch(input: S4CatalogInput): Promise<ToolResult<S4CatalogOutput>>
  patchPrepare(input: PatchInput): Promise<ToolResult<PatchOutput>>
}
```

## ADT CLI Wrapper Principle

Keep raw `adt-cli` output in artifact attachments when useful, but give skills normalized JSON. That avoids tying prompts to CLI formatting and makes stage outputs stable.

## Work-Order Gate Principle

Work-order creation is the main handoff between planning and code change. A work order must name its requirements, affected SAP objects, source findings, target decisions, out-of-scope items, and validation scenarios. Mutation tools should receive the work order context, not an unbounded chat transcript.

## Evidence Gate Principle

The tool layer should reject or warn on mutation tools such as `abap.patch.prepare` and `transport.create` unless required upstream artifacts exist. Missing or inferred evidence should remain visible in the work order and validation result; do not silently convert uncertainty into approval.

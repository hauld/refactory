# Tool Layer Notes

The skills assume the workbench exposes tools rather than direct shell commands. A thin adapter can wrap `adt-cli` and normalize responses to the contracts in `references/tool-contracts.md`.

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

## Evidence Gate Principle

The tool layer should reject or warn on mutation tools such as `abap.patch.prepare` and `transport.create` unless required upstream artifacts exist.

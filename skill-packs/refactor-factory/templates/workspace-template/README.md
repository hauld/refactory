# Refactor Factory Workspace Template

Copy this directory to start a workspace with shared technology profiles and two ready-to-use module definitions.

## Structure

```text
workspace.json
modules/
  r3-to-s4/module.json
  r3-to-dotnet/module.json
```

The workspace is the shared operating context. Each module is an independent source-to-target stream. Add cases under the selected module and keep each case folder as the execution contract.

## Start a module

1. Copy the selected module directory into the workspace's `modules/` directory.
2. Set its `owners` and `scope`; routing chooses a mode for each case.
3. Create a case under the module and run `refactor-case-routing`.
4. Preserve all traceable artifacts under the case folder.

The templates intentionally contain no business claims. Business intent and acceptance criteria must be established per case.

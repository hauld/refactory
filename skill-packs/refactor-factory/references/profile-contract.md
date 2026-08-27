# Profile Contract

A technology profile supplies the instructions and tools for one side of a refactor. The core skills remain technology-neutral.

```yaml
profileId: dotnet
role: source | target
languages: [csharp, visual-basic]
sourceArtifacts: [solution, project, packages, configuration, database-schema]
analysisTools: [roslyn, dotnet-cli, dependency-graph, runtime-telemetry]
targetChoices: [modern-dotnet, aspnet-core, ef-core, container, cloud-service]
validationTools: [dotnet-build, dotnet-test, analyzers, integration-tests, contract-tests]
releaseUnits: [pull-request, package, deployment, rollback]
```

Loading rules:

1. Load the source profile before source discovery.
2. Load the target profile before target blueprint and target-slice design.
3. Load a mapping profile only for cross-stack or non-obvious semantic conversion.
4. Record only conflicts that affect the chosen change.
5. Map behavior, data, security, operations, and failure modes when they cross the change boundary.

Keep stack-specific mapping details in the mapping profile rather than repeating them here.

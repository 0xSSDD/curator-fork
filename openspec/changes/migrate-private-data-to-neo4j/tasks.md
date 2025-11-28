## 1. Specification and Design
- [ ] 1.1 Confirm scope of private data to be migrated to Neo4j.
- [ ] 1.2 Finalize Neo4j dev container configuration (image tag, ports, volume name, auth).
- [ ] 1.3 Align environment variable names for Neo4j connection (dev/CI/prod).

## 2. Local Neo4j Dev Environment
- [ ] 2.1 Add a Docker or Docker Compose definition for a single Neo4j instance with:
  - [ ] Persistent named volume mounted at `/data`.
  - [ ] Exposed HTTP and Bolt ports.
  - [ ] Basic auth enabled (document default credentials).
- [ ] 2.2 Document in the root README:
  - [ ] How to start Neo4j for local development.
  - [ ] That data is persisted via the named volume.
  - [ ] How to wipe the local DB (stop container + remove volume, with explicit commands).
- [ ] 2.3 Optionally add a short health check / smoke test step to verify connectivity.

## 4. Cleanup and Validation

- [ ] 4.2 Update `openspec/project.md` and any relevant docs to reference Neo4j as the private data store (instead of SQLite where appropriate).
- [ ] 4.3 Run all tests and linters:
  - [ ] `pnpm lint:fix`
  - [ ] `pnpm typecheck`
  - [ ] `pnpm test`

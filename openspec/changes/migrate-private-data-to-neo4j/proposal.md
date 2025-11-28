# Change: Migrate private data storage from SQLite to Neo4j

## Why
Private data is currently stored in SQLite via Prisma. We want to move private data to Neo4j to better model graph-like relationships, align with the overall graph-first stack, and prepare for future features that benefit from graph queries.

## What Changes
- Replace the current SQLite-backed private data storage for the backend with a Neo4j-backed storage layer.
- Introduce a local Neo4j instance for development (Docker or Docker Compose) with persistent volumes so data survives container restarts.
- Extend the root README with:
  - Instructions to start/stop the local Neo4j container.
  - Description of volume-based persistence.
  - Clear, safe instructions for wiping the local Neo4j database.
- Introduce configuration for connecting to Neo4j in all environments (dev, CI, production), aligned with existing config patterns.

## Impact
- Affected specs:
  - `backend-storage` (new capability) – defines how private data is persisted and how local dev works.
- Affected code:
  - Backend database configuration (`DATABASE_URL` usage and related config).
  - Backend `DatabaseService` / persistence layer.
  - Any services that currently assume Prisma/SQLite for private data.
- Affected tooling/docs:
  - Root `README.md` (development section).
  - Potential new Docker/Docker Compose files for Neo4j local dev.

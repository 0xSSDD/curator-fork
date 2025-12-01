## Context
The backend currently uses Prisma + SQLite for persistence (with `DATABASE_URL` defaulting to `file:./dev.db`). We want to move private data to Neo4j for better graph modeling while keeping the existing Effect + Layer architecture and spec-driven development flow.

Neo4j will be used for **private data**. This change focuses on:
- Introducing Neo4j as a first-class backend dependency.
- Providing a reproducible, persistent local dev environment using Docker (or Docker Compose).
- Documenting operational workflows (start/stop/wipe).

## Goals / Non-Goals
- Goals:
  - Use Neo4j for private data storage in the backend.
  - Provide a simple local Neo4j setup (Docker / Docker Compose) with persistent volumes.
  - Document how to run and wipe Neo4j locally in the root README.
- Non-Goals:
  - Full migration of all historical data in production (out of scope here).
  - Refactoring all domain models to graph-native patterns (can be iterative).
  - Designing multi-node Neo4j clustering or advanced ops.

## Decisions

### 1) Neo4j deployment model for local dev
- Decision: Use a **single Neo4j container** with a named Docker volume mounted at `/data` for persistence.
- Rationale:
  - Matches Neo4js Docker docs recommendations for persistence.
  - Simple `docker compose up` or `docker run` flows for contributors.
- Example (Docker Compose sketch, not final code):
  ```yaml
  services:
    neo4j:
      image: neo4j:5
      ports:
        - "7474:7474"  # HTTP
        - "7687:7687"  # Bolt
      environment:
        NEO4J_AUTH: neo4j/test-password
      volumes:
        - neo4j_data:/data
      tty: true

  volumes:
    neo4j_data:
  ```

### 2) Configuration
- Decision: Backend reads a `NEO4J_URI`, `NEO4J_USERNAME`, `NEO4J_PASSWORD` (or equivalent) using the existing `Config` pattern.
- Rationale:
  - Keeps parity with how `DATABASE_URL` is read today.
  - Allows easy override per environment (dev, CI, production).

### 3) Wiping local DB
- Decision: Wiping local Neo4j data is documented as a **volume removal** operation, not an ad-hoc Cypher script.
- Rationale:
  - Consistent with Docker-based persistence (volume as the unit of data).
  - Easy to explain and reproduce.
- Example conceptual workflow (to be documented in README, not final commands here):
  - Stop the container.
  - Remove or recreate the named volume to wipe the DB.

## Risks / Trade-offs
- **Risk**: Increased operational complexity (new dependency).
  - Mitigation: Keep local dev flow to one simple Docker/Docker Compose file and minimal env config.
- **Risk**: Data model migration complexity.
  - Mitigation: Start by targeting **private data only**, and isolate new code paths.

## Migration Plan
1. Introduce Neo4j connection/config layer (without switching traffic).
2. Implement minimal graph schema for private data and write paths.
3. Implement read paths in parallel with existing SQLite-backed paths (if necessary).
4. Switch feature flags / configuration to route private data to Neo4j.
5. Remove deprecated SQLite-backed private-data logic when stable.

## Open Questions
- Do we keep Prisma/SQLite around for any non-private data, or is the long-term plan to move everything to Neo4j?
- Exact naming for dev containers and volumes (e.g. `curator_neo4j`, `curator_neo4j_data`).
- Whether CI should spin up Neo4j for tests (likely yes, but scope can be a follow-up change).

# Project Context

## Purpose
Curator is a full-stack application with a frontend and a backend.

- Frontend: Geo Curator UI for exploring and curating on-chain / graph data and real-time sessions.
- Backend: Effect Platform HTTP API that powers the app, providing typed endpoints over a Prisma-backed SQLite database.

Goals:
- Strongly typed, spec-driven behavior.
- Clear separation between UI, HTTP/API layer, services, and domain models.
- High observability, robust error handling, and safe data access.

## Tech Stack

### Frontend (apps/curator-frontend)
- Language: TypeScript
- Framework: React (Vite-powered SPA)
- Tooling:
  - Vite for dev/build (`vite`, `@vitejs/plugin-react`)
  - Tailwind CSS v4 (`tailwindcss`, `@tailwindcss/vite`, `tw-animate-css`)
  - Local design system: `@geo/design-system`
  - Shared utilities: `@geo/curator-utils`
- Data / routing / ecosystem:
  - TanStack Router (`@tanstack/react-router`, `@tanstack/router-plugin`)
  - TanStack Query (`@tanstack/react-query`)
  - Effect (`effect`, `@effect/platform`)
  - Hypergraph (`@graphprotocol/hypergraph`, `@graphprotocol/hypergraph-react`, `@graphprotocol/grc-20`)
  - LiveKit (`@livekit/components-react`, `@livekit/components-styles`, `livekit-client`)
  - Auth UI: `@privy-io/react-auth`
  - Other helpers: `clsx`, `tailwind-merge`, `viem`

### Backend (apps/curator-backend)
- Runtime: Node.js with `tsx` for dev
- Language: TypeScript (ES2022, strict mode)
- Framework / libraries:
  - Effect Platform HTTP (`@effect/platform`, `@effect/platform-node`, `effect`)
  - RPC and SQL: `@effect/rpc`, `@effect/sql`, `@effect/cluster`, `@effect/opentelemetry`
- Database:
  - **Target**: Neo4j as the primary graph database for private data (see `docker-compose.neo4j.yml` for local dev).
  - **Legacy**: SQLite via Prisma (`prisma`, `@prisma/client`) used during the migration period.
- Authentication:
  - Privy server-side auth (`@privy-io/server-auth`)
  - Custom session tokens for internal auth
- Other:
  - `cors`, `@noble/hashes`, `livekit-server-sdk`
- Build:
  - `tsup` for builds
  - `tsx` for dev

### Monorepo Tooling (root)
- Package manager: `pnpm` (monorepo workspaces)
- TypeScript: `typescript` with project refs (`tsc -b`)
- Testing:
  - Vitest (`vitest`)
  - Effect testing: `@effect/vitest`
  - E2E: Playwright (`@playwright/test`)
- Linting / formatting:
  - Biome (`@biomejs/biome`)
- Misc:
  - `dotenv`, `glob`, Babel tooling for pure-call annotations

## Project Conventions

### Code Style
- Biome is the single source of truth for linting and formatting.
- Line width: 120 characters.
- Indentation: 2 spaces.
- Single quotes for TS/JS.
- TypeScript:
  - `strict` mode enabled.
  - Do **not** use `any` or unsafe type assertions in production code.
  - Prefer explicit types and Effect patterns (`Effect.fn`).
- Tests:
  - Use `@effect/vitest` for Effect code.
  - Import: `import { assert, describe, it } from "@effect/vitest"`.
  - **Forbidden**: `expect` from Vitest in Effect tests; always use `assert.*`.

### Architecture Patterns
- Monorepo layout:
  - `apps/curator-frontend` – frontend app (Vite + React).
  - `apps/curator-backend` – Effect Platform HTTP API.
  - `packages/curator-utils` – shared utilities.
  - `packages/design-system` – shared design system.
- Backend structure:
  - `src/config/` – configuration modules.
  - `src/http/` – HTTP API definitions and handlers.
  - `src/services/` – business logic services.
  - `src/domain/` – domain models (Effect Schema).
  - `prisma/` – database schema and migrations.
  - `test/` – test code.
  - `specs/` – feature specifications.
  - `patterns/` – implementation patterns (HTTP API, layer composition, testing).
- Principles:
  - Input validation at boundaries using Effect Schema.
  - Layer-based dependency injection (see `patterns/layer-composition.md`).
  - Early returns preferred over deep nesting.
  - HTTP APIs follow patterns in `patterns/http-api.md`.

### Testing Strategy
- Unit/integration:
  - Vitest as the test runner.
  - Effect-aware tests via `@effect/vitest` with `it.effect` and `Effect.fn`.
  - Assertion style: `assert.*` only for Effect tests.
- Locations:
  - `test/**/*.test.ts`
  - `src/**/*.test.ts`
- E2E:
  - Playwright tests via root scripts:
    - `pnpm test:e2e`
    - `pnpm test:e2e:ui`
    - `pnpm test:e2e:debug`
- Expectations:
  - New behavior ships with tests.
  - Prefer testing via public APIs/services, not private internals.

### Git Workflow
- Primary branch: `main` (stable).
- All work is done on branches and merged into `main` via pull requests.
- Branch naming:
  - Short, kebab-case names that describe the change (e.g. `add-auth-endpoints`, `fix-prisma-migrations`).
- Commit messages:
  - Imperative mood (e.g. `add user onboarding API`, `fix session validation`).
  - Reference specs or OpenSpec change-ids when relevant.
- Spec-driven changes:
  - For new capabilities / breaking changes, follow `openspec/AGENTS.md`:
    - Use verb-led `change-id` (`add-…`, `update-…`, `remove-…`).
    - Write deltas under `openspec/changes/<change-id>/`.

## Domain Context
- Backend is an Effect Platform HTTP API migration of an older Express server.
- WebSocket behavior from the legacy server is intentionally excluded for now and will be migrated separately.
- Domain models live in `src/domain` and are defined with Effect Schema.
- Failures are modeled with tagged errors (`Data.TaggedError`) and handled via Effect.
- Focus on:
  - Strong typing end-to-end.
  - Explicit error channels.
  - Observability and resource safety (Effect-managed resources).

## Important Constraints
- **Spec-driven development (from CLAUDE.md)**:
  - Features must follow the multi-phase flow:
    1. `instructions.md`
    2. `requirements.md`
    3. `design.md`
    4. `plan.md`
    5. Implementation
  - Each phase requires explicit user authorization before moving to the next.
  - **Never** implement features without a corresponding spec flow.
- **Command rules**:
  - Use `pnpm` for all package and script management.
  - Do **not** automatically run `pnpm dev`:
    - Dev servers should only be started manually by the user.
    - Prefer tests and specs over running the app ad hoc.
- **Code quality gate (from CLAUDE.md)**:
  - After **every** file change:
    1. Run `pnpm lint:fix`.
    2. Run `pnpm typecheck` (or root `check` script as appropriate).
    3. Fix **all** lint and type errors before continuing.
- **Type safety**:
  - No `any` in production code.
  - Avoid type assertions except in tightly controlled boundaries.

## External Dependencies
- **Privy**
  - `@privy-io/react-auth` – frontend auth UI.
  - `@privy-io/server-auth` – backend auth.
- **Prisma**
  - ORM for SQLite schema and migrations.
- **Neo4j**
  - Local development graph database, run via `docker-compose.neo4j.yml` and accessed over Bolt.
- **Effect Platform / effect**
  - Functional effect system and HTTP platform for backend and some frontend logic.
- **@effect/vitest**
  - Effect-aware testing for backend and shared code.
- **LiveKit**
  - Realtime communication (client and server).
- **Hypergraph / GRC-20**
  - Graph Protocol integrations for Hypergraph and GRC-20.
- Any additional major external services (logging, metrics, analytics, feature flags, etc.) should be documented here when introduced.

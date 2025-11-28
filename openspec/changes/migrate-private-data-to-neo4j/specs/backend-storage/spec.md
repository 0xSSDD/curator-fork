## ADDED Requirements

### Requirement: Neo4j as private data store
The system SHALL use Neo4j as the primary store for private data in the backend.

#### Scenario: Private data persisted in Neo4j
- **GIVEN** the backend is running with a configured Neo4j instance
- **WHEN** private data is created or updated
- **THEN** the data SHALL be stored in Neo4j

### Requirement: Local Neo4j dev environment
The project SHALL provide a local Neo4j instance for backend development using Docker or Docker Compose with persistent storage.

#### Scenario: Start local Neo4j with persistence
- **GIVEN** Docker (and optionally Docker Compose) is installed
- **WHEN** the documented command from the README is executed to start Neo4j
- **THEN** a Neo4j container SHALL start with:
  - A named volume (or equivalent) mounted for `/data`
  - Exposed HTTP and Bolt ports
  - Authentication configured as documented

#### Scenario: Data persists across container restarts
- **GIVEN** Neo4j is running via the documented Docker/Docker Compose setup
- **AND** a user writes private data through the backend
- **WHEN** the container is stopped and restarted using the documented commands
- **THEN** the previously written data SHALL still be present

### Requirement: Wiping local Neo4j database
The project SHALL document a safe procedure for wiping local Neo4j data used in development.

#### Scenario: Developer wipes local database
- **GIVEN** a developer has a running Neo4j dev container and volume
- **WHEN** they follow the documented wipe DB commands in the README
- **THEN** the Neo4j dev container SHALL be stopped
- **AND** the persistent volume (or data directory) SHALL be removed or recreated
- **AND** after restarting Neo4j, the database SHALL be empty of previous dev data

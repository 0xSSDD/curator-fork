## ADDED Requirements

### Requirement: Vercel production deployments from main
The system SHALL deploy the frontend to Vercel Production on pushes to the main branch, using the existing GitHub Actions workflow.

#### Scenario: Production deployment on main push
- **GIVEN** code is pushed to the `main` branch
- **WHEN** the Vercel deployment workflow runs
- **THEN** a Vercel Production deployment SHALL be created
- **AND** the Production URL SHALL be visible in the GitHub Actions summary

### Requirement: Vercel preview deployments for pull requests
The system SHALL create Vercel Preview deployments for pull requests targeting `main`, without affecting the Production deployment.

#### Scenario: Preview deployment for PR open or reopen
- **GIVEN** a pull request targets the `main` branch
- **WHEN** the Vercel Preview workflow runs on `pull_request` events of type `opened` or `reopened`
- **THEN** a Vercel Preview deployment SHALL be created using the Vercel CLI without the `--prod` flag
- **AND** the Preview URL SHALL be available in the workflow summary

#### Scenario: Preview deployment updated on new commits
- **GIVEN** a pull request targeting `main` already has a Preview deployment
- **WHEN** new commits are pushed to the PR branch and GitHub emits a `pull_request` event of type `synchronize`
- **THEN** the Vercel Preview workflow SHALL re-run
- **AND** a new Preview deployment SHALL be created for the updated commit
- **AND** the updated Preview URL SHALL be available in the workflow summary

#### Scenario: Preview URL commented on pull request
- **GIVEN** a pull request targets `main` and the Vercel Preview workflow successfully creates a Preview deployment
- **WHEN** the workflow completes
- **THEN** the Preview URL SHALL be posted as a comment on the pull request
- **AND** for subsequent successful preview deployments on the same PR, the latest Preview URL SHALL be easy to find (e.g., by updating an existing comment or adding a new clearly labeled comment)

### Requirement: Separation of preview and production environments
The system SHALL keep Preview and Production deployments logically separated and avoid unintended Production deployments from preview events.

#### Scenario: No production deploy on preview events
- **GIVEN** a pull request is opened, reopened, or updated for a branch targeting `main`
- **WHEN** the Vercel Preview workflow runs
- **THEN** it SHALL NOT trigger a Production deployment
- **AND** only Preview deployments SHALL be created

#### Scenario: Production deploys only from main
- **GIVEN** a commit is pushed or merged into `main`
- **WHEN** the Vercel Production workflow runs
- **THEN** it SHALL deploy using the Production configuration (including the `--prod` flag where applicable)
- **AND** it SHALL NOT reuse any Preview-only behavior or triggers.

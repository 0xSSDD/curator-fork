# Change: Add Vercel preview deployments for branches and PRs

## Why
Currently, the GitHub Actions workflow only deploys to Vercel Production on pushes to `main`. We want each pull request targeting `main` to have its own Preview deployment URL, while keeping the existing production deploy behavior unchanged and explicitly separated.

This aligns with Vercel best practices and makes it easier to review frontend changes in isolation.

## What Changes
- Introduce a separate GitHub Actions workflow (e.g. `.github/workflows/vercel-preview.yml`) that:
  - Runs on pull requests targeting `main`.
  - Re-runs when new commits are pushed to the PR branch.
  - Uses the same build and environment configuration as the existing production workflow.
  - Deploys with the Vercel CLI **without** the `--prod` flag to create Preview deployments.
  - Comments the resulting Preview URL on the pull request.
- Keep the existing Production deployment on `main` unchanged.
- Update documentation (`VERCEL_DEPLOY_SETUP.md` and optionally `README.md`) to:
  - Describe when Preview vs Production deployments are triggered.
  - Show how to find and use Preview URLs during review.

## Impact
- Affected specs:
  - `deployments` (new capability) – describes Production vs Preview deployment behavior.
- Affected code / automation:
  - New workflow file: `.github/workflows/vercel-preview.yml`.
  - Existing workflow: `.github/workflows/vercel-deploy.yml` (read-only or minor docs/comments only).
- Affected docs:
  - `VERCEL_DEPLOY_SETUP.md`
  - Possibly `README.md` (short mention of Preview deploys under development section).

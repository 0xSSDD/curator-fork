## 1. Specification and Design
- [ ] 1.1 Confirm which events should trigger Preview deployments:
  - [ ] Branches with PRs targeting `main` (pull_request)
- [ ] 1.2 Decide on workflow structure:
  - [ ] Separate workflow file for previews: `.github/workflows/vercel-preview.yml`.
- [ ] 1.3 Decide how Preview URLs are surfaced:
  - [ ] GitHub Actions summary
  - [ ] Pull request comment with the Preview URL

## 2. GitHub Actions Workflow
- [ ] 2.1 Add preview workflow triggers:
  - [ ] `pull_request` on `main` with types `opened`, `reopened`, `synchronize`.
- [ ] 2.2 Configure Preview deploy job:
  - [ ] Reuse the same install/build steps and env vars as the production workflow.
  - [ ] Use Vercel CLI without `--prod` to create Preview deployments.
  - [ ] Ensure correct `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID` are used.
- [ ] 2.3 Ensure Production job remains unchanged and only runs on `push` to `main`.
- [ ] 2.4 Post Preview URL as PR comment:
  - [ ] Capture Preview URL from the Vercel deploy step output.
  - [ ] Use `GITHUB_TOKEN` (e.g. via `gh api` or `actions/github-script`) to create or update a PR comment with the URL.

## 3. Documentation
- [ ] 3.1 Update `VERCEL_DEPLOY_SETUP.md`:
  - [ ] Describe the Preview workflow (triggers, environment).
  - [ ] Show how to find Preview URLs from GitHub Actions and PR comments.
  - [ ] Clarify difference between Preview and Production deployments.
- [ ] 3.2 Add a short note to `VERCEL_DEPLOY_SETUP.md`
  - [ ] Mention that pull requests get Vercel Preview URLs.

## 4. Validation
- [ ] 4.1 Test Preview deployment flow:
  - [ ] Open a test PR targeting `main` and verify a Preview URL is created and commented on the PR.
  - [ ] Push additional commits to the PR and verify the workflow re-runs and the URL is updated/visible.
- [ ] 4.2 Test Production deployment flow:
  - [ ] Push or merge to `main` and verify Production deploy still works as before.
- [ ] 4.3 Run CI checks:
  - [ ] `pnpm lint`
- [ ] 4.4 Validate this change with `openspec validate add-vercel-preview-deployments --strict`.

# E2E Tests

End-to-end tests using Playwright with Privy test accounts.

## Quick Start

```bash
# Run tests (dev server starts automatically)
pnpm test:e2e

# Run with UI mode (recommended)
pnpm test:e2e:ui

# Debug mode
pnpm test:e2e:debug
```

## Setup

1. Go to [Privy Dashboard](https://dashboard.privy.io) → **User management** → **Authentication** → **Advanced**
2. Enable **"Enable test accounts"**
3. Copy `.env.test.example` to `.env.test` and fill in credentials

```bash
cp .env.test.example .env.test
# Edit .env.test with your test credentials
```

[Privy test account docs](https://docs.privy.io/recipes/using-test-accounts)

## Test Users

- **USER1** - New user without profile → redirects to profile creation
- **USER2** - Existing user with profile → redirects to `/bounties`

## Writing Tests

```typescript
import { test } from '@playwright/test';
import { loginWithEmailAndOTP, signOut } from './login-logout-helpers.js';
import { TEST_USERS } from './test-users.js';

test('My test', async ({ page }) => {
  await test.step('Navigate', async () => {
    await page.goto('/');
  });

  await test.step('Login', async () => {
    await loginWithEmailAndOTP(page, TEST_USERS.USER1.email, TEST_USERS.USER1.otpCode);
  });

  // Your test logic
});
```

**Best Practices**
- Use `test.step()` for organization
- Prefer `data-testid` attributes for selectors
- Use helper functions from `login-logout-helpers.ts`

## Troubleshooting

**Tests fail during login**
- Verify credentials in `.env.test` match Privy Dashboard
- Ensure test accounts are enabled in Privy Dashboard
- Use UI mode: `pnpm test:e2e:ui`

**Element not found**
- Add `data-testid` attributes for reliable selectors
- Use UI mode to inspect elements

## CI/CD

Test accounts use fixed OTP codes, perfect for CI/CD:

```yaml
- name: Run E2E tests
  run: pnpm test:e2e
```

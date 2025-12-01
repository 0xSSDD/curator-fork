import { expect, test } from '@playwright/test';
import { loginWithEmailAndOTP, signOut, verifyUserIsNotAuthenticated } from '../login-logout-helpers.js';
import { TEST_USERS } from '../test-users.js';

/**
 * Test for existing users with a Curator account
 * Verifies that users are redirected to the bounties page
 */
test('Existing user should be redirected to bounties page', async ({ page }) => {
  const user = TEST_USERS.USER2;

  await test.step('Navigate to app homepage', async () => {
    await page.goto('/');
  });

  await test.step(`Login as existing user: ${user.email}`, async () => {
    await loginWithEmailAndOTP(page, user.email, user.otpCode);
  });

  await test.step('Verify user is redirected to bounties page', async () => {
    await expect(page).toHaveURL('/bounties', { timeout: 10000 });
  });

  await test.step('Sign out via profile menu', async () => {
    await signOut(page);
  });

  await test.step('Verify user is logged out', async () => {
    await verifyUserIsNotAuthenticated(page);
  });
});

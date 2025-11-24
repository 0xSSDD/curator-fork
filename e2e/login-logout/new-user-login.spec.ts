import { expect, test } from '@playwright/test';
import { loginWithEmailAndOTP, verifyUserIsNotAuthenticated } from '../login-logout-helpers.js';
import { TEST_USERS } from '../test-users.js';

/**
 * Test for new users without a Curator account
 * Verifies that users are redirected to the profile creation page
 */
test('New user should be redirected to profile creation page', async ({ page }) => {
  const user = TEST_USERS.USER1;

  await test.step('Navigate to app homepage', async () => {
    await page.goto('/');
  });

  await test.step(`Login as new user: ${user.email}`, async () => {
    // Skip session check for new users - session created after profile completion
    await loginWithEmailAndOTP(page, user.email, user.otpCode);
  });

  await test.step('Verify user is redirected to profile creation page', async () => {
    const fillOutProfileText = page.getByText('Fill out your profile');
    await expect(fillOutProfileText).toBeVisible({ timeout: 10000 });
  });

  await test.step('Verify user is authenticated (Sign out button visible)', async () => {
    const signOutButton = page.getByRole('button', { name: /sign out/i });
    await expect(signOutButton).toBeVisible({ timeout: 5000 });
  });

  await test.step('Click "Sign out" button', async () => {
    const signOutButton = page.getByRole('button', { name: /sign out/i });
    await signOutButton.click();
  });

  await test.step('Verify user is logged out', async () => {
    await verifyUserIsNotAuthenticated(page);
  });
});

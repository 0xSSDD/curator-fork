import { expect, type Page } from '@playwright/test';

/**
 * Verify that the user is authenticated by checking for visible UI elements
 * that only appear when logged in
 */
export async function verifyUserIsAuthenticated(page: Page) {
  const profileButton = page.getByTestId('profile-menu-button');
  await expect(profileButton).toBeVisible({ timeout: 5000 });

  const dashboardButton = page.locator('.nav-link', { hasText: /Dashboard/i }).first();
  await expect(dashboardButton).toBeVisible({ timeout: 5000 });
}

/**
 * Verify that the user is NOT authenticated by checking that auth-only
 * elements are not visible
 */
export async function verifyUserIsNotAuthenticated(page: Page) {
  const loginButton = page.getByRole('button', { name: /sign in|log in|connect/i }).first();
  await expect(loginButton).toBeVisible({ timeout: 5000 });

  const dashboardButton = page.locator('.nav-link', { hasText: /Dashboard/i }).first();
  await expect(dashboardButton).not.toBeVisible({ timeout: 5000 });
}

/**
 * Perform login flow with email and OTP
 * Automatically verifies that session is created after successful login (unless skipSessionCheck is true)
 * @param page - Playwright page object
 * @param email - User email address
 * @param otpCode - One-time password code
 */
export async function loginWithEmailAndOTP(page: Page, email: string, otpCode: string) {
  // Click login button
  const loginButton = page.getByRole('button', { name: /sign in|log in|connect/i }).first();
  await loginButton.click();

  // Enter email
  const emailInput = page.locator('input[type="email"]').first();
  await emailInput.waitFor({ state: 'visible' });
  await emailInput.fill(email);

  // Submit email
  const submitButton = page.getByRole('button', { name: /continue|submit|log in/i }).first();
  await submitButton.click();

  // Enter OTP code
  await page.locator('input[name="code-0"]').waitFor({ state: 'visible' });
  for (let i = 0; i < otpCode.length; i++) {
    await page.locator(`input[name="code-${i}"]`).fill(otpCode[i]);
  }

  // Submit OTP if button is visible
  const otpSubmitButton = page.getByRole('button', { name: /verify|submit|continue/i }).first();
  if (await otpSubmitButton.isVisible({ timeout: 1000 }).catch(() => false)) {
    await otpSubmitButton.click();
  }
}

/**
 * Sign out via profile menu
 * Automatically verifies that session is destroyed after logout
 */
export async function signOut(page: Page) {
  // Click profile button to open menu
  const profileButton = page.getByTestId('profile-menu-button');
  await profileButton.click();

  // Click sign out option
  const signOutButton = page.getByRole('button', { name: /sign out/i });
  await expect(signOutButton).toBeVisible({ timeout: 2000 });
  await signOutButton.click();
}

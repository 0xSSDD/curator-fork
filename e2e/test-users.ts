/**
 * Test users for E2E testing
 * These are Privy test accounts with fixed OTP codes loaded from environment variables
 *
 * To set up test accounts:
 * 1. Go to https://dashboard.privy.io
 * 2. Navigate to User management > Authentication > Advanced
 * 3. Enable "Enable test accounts"
 * 4. Copy the credentials to .env.test file
 */

export interface TestUser {
  email: string;
  phoneNumber: string;
  otpCode: string;
  description: string;
}

function getEnvVar(key: string): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}. Please check your .env.test file.`);
  }
  return value;
}

export const TEST_USERS = {
  USER1: {
    email: getEnvVar('TEST_USER1_EMAIL'),
    phoneNumber: getEnvVar('TEST_USER1_PHONE'),
    otpCode: getEnvVar('TEST_USER1_OTP'),
    description: 'New user without Curator profile',
  },
  USER2: {
    email: getEnvVar('TEST_USER2_EMAIL'),
    phoneNumber: getEnvVar('TEST_USER2_PHONE'),
    otpCode: getEnvVar('TEST_USER2_OTP'),
    description: 'Existing user with Curator profile',
  },
} as const;

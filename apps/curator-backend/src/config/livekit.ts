import { Config } from 'effect';

/**
 * Privy configuration
 */
export const livekitApiKeyConfig = Config.string('LIVEKIT_API_KEY');
export const livekitApiSecretConfig = Config.redacted('LIVEKIT_API_SECRET');
export const livekitUrlConfig = Config.string('LIVEKIT_URL');

/**
 * Load and validate LiveKit configuration
 */
export const livekitConfig = Config.all({
  apiKey: livekitApiKeyConfig,
  apiSecret: livekitApiSecretConfig,
  url: livekitUrlConfig,
});

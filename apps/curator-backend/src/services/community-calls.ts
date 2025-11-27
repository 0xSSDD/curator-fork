import { Errors } from '@geo/curator-utils';
import { Config, Context, Effect, Layer } from 'effect';
import { AccessToken } from 'livekit-server-sdk';

export class CommunityCallService extends Context.Tag('CommunityCallService')<
  CommunityCallService,
  {
    readonly getToken: (room: string, username: string) => Effect.Effect<string, Errors.CommunityCallGetTokenError>;
    readonly getUrl: () => Effect.Effect<string, Errors.CommunityCallGetUrlError>;
  }
>() {}

export const layer = Effect.gen(function* () {
  const apiKey = yield* Config.string('LIVEKIT_API_KEY').pipe(Config.orElse(() => Config.succeed('')));
  const apiSecret = yield* Config.string('LIVEKIT_API_SECRET').pipe(Config.orElse(() => Config.succeed('')));
  const livekitUrl = yield* Config.string('LIVEKIT_URL').pipe(Config.orElse(() => Config.succeed('')));

  const getToken = Effect.fn('getToken')(function* (room: string, username: string) {
    if (!apiKey || !apiSecret) {
      return yield* new Errors.CommunityCallGetTokenError({ message: 'Missing LiveKit configuration' });
    }

    const token = yield* Effect.tryPromise({
      try: () => {
        const at = new AccessToken(apiKey, apiSecret, { identity: username });
        at.addGrant({ room, roomJoin: true, canPublish: true, canSubscribe: true });
        return at.toJwt();
      },
      catch: (cause) => {
        if (cause instanceof Error) {
          return new Errors.CommunityCallGetTokenError({ message: cause.message });
        }
        return new Errors.CommunityCallGetTokenError({ message: 'Failed to get token' });
      },
    });

    return token;
  });

  const getUrl = Effect.fn('getUrl')(function* () {
    if (!livekitUrl) {
      return yield* new Errors.CommunityCallGetUrlError({ message: 'Missing LiveKit URL' });
    }
    return livekitUrl;
  });

  return {
    getToken,
    getUrl,
  } as const;
}).pipe(Layer.effect(CommunityCallService));

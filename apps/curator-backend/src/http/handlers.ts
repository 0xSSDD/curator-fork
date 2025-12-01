import { HttpApiBuilder } from '@effect/platform';
import { Api } from '@geo/curator-utils';
import { Effect, Layer } from 'effect';
import * as CommunityCallService from '../services/community-calls.js';
import * as KnowledgeGraphProfileService from '../services/knowledge-graph-profile.js';

/**
 * Health Group Handlers
 */
const HealthGroupLive = HttpApiBuilder.group(Api.curatorApi, 'Health', (handlers) => {
  return handlers.handle('status', () => Effect.succeed('OK'));
});

/**
 * Profile Group Handlers
 */
const ProfileGroupLive = HttpApiBuilder.group(Api.curatorApi, 'Profile', (handlers) => {
  return handlers
    .handle(
      'getProfileSkills',
      Effect.fn('getProfileSkills')(function* ({ urlParams }: { urlParams: { query: string } }) {
        const knowledgeGraphProfileService = yield* KnowledgeGraphProfileService.KnowledgeGraphProfileService;

        const skills = yield* knowledgeGraphProfileService.findSkills(urlParams.query);
        return { skills };
      }),
    )
    .handle(
      'getProfileCompanies',
      Effect.fn('getProfileCompanies')(function* ({ urlParams }: { urlParams: { query: string } }) {
        const knowledgeGraphProfileService = yield* KnowledgeGraphProfileService.KnowledgeGraphProfileService;

        const companies = yield* knowledgeGraphProfileService.findCompanies(urlParams.query);
        return { companies };
      }),
    );
});

/**
 * Community Call Group Handlers
 */
const CommunityCallGroupLive = HttpApiBuilder.group(Api.curatorApi, 'CommunityCall', (handlers) => {
  return handlers.handle(
    'getCommunityCallToken',
    Effect.fn('getCommunityCallToken')(function* ({ payload }: { payload: { room: string; username: string } }) {
      const communityCallService = yield* CommunityCallService.CommunityCallService;

      const token = yield* communityCallService.getToken(payload.room, payload.username);
      const url = yield* communityCallService.getUrl();
      return { token, url };
    }),
  );
});

/**
 * All handlers combined
 */
export const HandlersLive = Layer.mergeAll(HealthGroupLive, ProfileGroupLive, CommunityCallGroupLive);

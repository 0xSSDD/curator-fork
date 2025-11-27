import { FetchHttpClient } from '@effect/platform';
import {
  ControlBar,
  GridLayout,
  ParticipantTile,
  RoomAudioRenderer,
  RoomContext,
  useTracks,
} from '@livekit/components-react';
import '@livekit/components-styles';
import { createFileRoute } from '@tanstack/react-router';
import { Effect } from 'effect';
import { Room, Track } from 'livekit-client';
import { useEffect, useState } from 'react';
import { ApiClient } from '../utils/api-client';

const getCommunityCallToken = async (room: string, username: string) => {
  const getCommunityCallToken = Effect.gen(function* () {
    const apiClient = yield* ApiClient;
    const token = yield* apiClient.CommunityCall.getCommunityCallToken({ payload: { room, username } });
    return token;
  }).pipe(Effect.provide(FetchHttpClient.layer));
  const result = await Effect.runPromise(getCommunityCallToken);
  return result;
};

export const Route = createFileRoute('/community-call')({
  component: RouteComponent,
  loader: async () => {
    // create a random username
    const username = Math.random().toString(36).substring(2, 15);
    const { token, url } = await getCommunityCallToken('test-room', username);
    return { token, url, username };
  },
});

function RouteComponent() {
  const { token, url, username } = Route.useLoaderData();
  const [room] = useState(
    () =>
      new Room({
        // Optimize video quality for each participant's screen
        adaptiveStream: true,
        // Enable automatic audio/video quality optimization
        dynacast: true,
      }),
  );

  // Connect to room
  useEffect(() => {
    let mounted = true;

    const connect = async () => {
      if (mounted) {
        await room.connect(url, token);
      }
    };
    connect();

    return () => {
      mounted = false;
      room.disconnect();
    };
  }, [room, token, url]);

  return (
    <RoomContext.Provider value={room}>
      <div>
        <h1>Community Call</h1>
        <p>Username: {username}</p>
        <div data-lk-theme="default" style={{ height: '100vh' }}>
          <MyVideoConference />
          {/* The RoomAudioRenderer takes care of room-wide audio for you. */}
          <RoomAudioRenderer />
          {/* Controls for the user to start/stop audio, video, and screen share tracks */}
          <ControlBar />
        </div>
      </div>
    </RoomContext.Provider>
  );
}

function MyVideoConference() {
  // `useTracks` returns all camera and screen share tracks. If a user
  // joins without a published camera track, a placeholder track is returned.
  const tracks = useTracks(
    [
      { source: Track.Source.Camera, withPlaceholder: true },
      { source: Track.Source.ScreenShare, withPlaceholder: false },
    ],
    { onlySubscribed: false },
  );
  return (
    <GridLayout tracks={tracks} style={{ height: 'calc(100vh - var(--lk-control-bar-height))' }}>
      {/* The GridLayout accepts zero or one child. The child is used
      as a template to render all passed in tracks. */}
      <ParticipantTile />
    </GridLayout>
  );
}

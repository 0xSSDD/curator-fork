import { Graph, type Id, type Op } from '@graphprotocol/grc-20';
import { usePrivy, useWallets } from '@privy-io/react-auth';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useCallback, useState } from 'react';
import type { EntityItem, Network } from '../types.js';
import { createAccountSpace } from '../utils/create-account-space.js';
import { fetchGeoProfile } from '../utils/fetch-geo-profile.js';

export type CreatingAccountSpaceState = 'creating-space' | 'finalizing' | 'inactive';
export type OnboardingStep = 'edit-profile' | 'create-account-space' | 'finalizing-account-space' | 'complete';
export type GeoAccountState =
  | { status: 'loading' }
  | { status: 'signed-out' }
  | {
      status: 'signed-in';
      onboardingStep: OnboardingStep;
      createAccount: (props: {
        name: string;
        githubUrl: string;
        xUrl: string;
        linkedinUrl: string;
        avatarData: { id: Id; ops: Op[]; cid: string } | undefined;
        worksAt: EntityItem[];
        skills: EntityItem[];
        network: Network;
      }) => Promise<{ accountId: string; spaceId: string; spaceEntityId: string } | null>;
      profile: { name: string } | null | undefined;
    };

export const useGeoAccount = (): GeoAccountState => {
  const { authenticated: privyAuthenticated, ready: privyReady } = usePrivy();
  const { wallets, ready: walletsReady } = useWallets();
  const [createAccountSpaceState, setCreateAccountSpaceState] = useState<CreatingAccountSpaceState>('inactive');
  const queryClient = useQueryClient();

  const createAccount = useCallback(
    async ({
      name,
      githubUrl,
      xUrl,
      linkedinUrl,
      avatarData,
      network,
      worksAt,
      skills,
    }: {
      name: string;
      githubUrl: string;
      xUrl: string;
      linkedinUrl: string;
      avatarData: { id: Id; ops: Op[]; cid: string } | undefined;
      network: Network;
      worksAt: EntityItem[];
      skills: EntityItem[];
    }) => {
      setCreateAccountSpaceState('creating-space');
      try {
        if (!walletsReady) return null;
        const embeddedWallet = wallets.find((wallet) => wallet.walletClientType === 'privy') || wallets[0];
        if (!embeddedWallet?.address) return null;

        const { accountId, spaceId, spaceEntityId } = await createAccountSpace({
          accountAddress: embeddedWallet.address,
          name,
          githubUrl,
          xUrl,
          linkedinUrl,
          avatarData,
          worksAt,
          skills,
          network,
        });
        setCreateAccountSpaceState('finalizing');
        await new Promise((resolve) => setTimeout(resolve, 3000));

        queryClient.invalidateQueries({ queryKey: ['current-user-profile'] });
        setCreateAccountSpaceState('inactive');
        return {
          accountId,
          spaceId,
          spaceEntityId,
        };
      } catch (error) {
        console.error(error);
        setCreateAccountSpaceState('inactive');
        return null;
      }
    },
    [walletsReady, wallets, queryClient],
  );

  const embeddedWallet = wallets.find((wallet) => wallet.walletClientType === 'privy') || wallets[0];

  const { data: profile, isFetched } = useQuery({
    enabled: walletsReady && wallets.length > 0 && !!embeddedWallet?.address,
    queryKey: ['current-user-profile', embeddedWallet?.address],
    queryFn: async () => {
      if (!walletsReady) return null;
      if (!embeddedWallet?.address) return null;

      // Fetch from API (React Query handles caching)
      const result = await fetchGeoProfile({
        accountAddress: embeddedWallet.address,
        url: `${Graph.TESTNET_API_ORIGIN}/graphql`,
      });

      if (!result) return null;
      return result;
    },
    staleTime: 1000 * 60 * 5, // Consider data fresh for 5 minutes
    refetchOnWindowFocus: true, // Refetch when window regains focus (if data is stale)
    refetchOnMount: true, // Refetch when component mounts (if data is stale)
  });

  if (privyReady && !privyAuthenticated) {
    return { status: 'signed-out' };
  }

  if (!privyReady || !walletsReady || wallets.length === 0 || !isFetched) {
    return { status: 'loading' };
  }

  let step: OnboardingStep = 'edit-profile';
  if (createAccountSpaceState === 'creating-space') {
    step = 'create-account-space';
  }
  if (createAccountSpaceState === 'finalizing') {
    step = 'finalizing-account-space';
  }
  if (profile) {
    step = 'complete';
  }

  return {
    status: 'signed-in',
    onboardingStep: step,
    createAccount,
    profile,
  };
};

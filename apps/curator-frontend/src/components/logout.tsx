import { Button } from '@geo/design-system';
import { usePrivy } from '@privy-io/react-auth';

/**
 * Reusable logout hook that handles Privy logout, cache clearing, and navigation
 */
export function useLogout() {
  const { logout: privyLogout } = usePrivy();

  return async () => {
    await privyLogout();
    // we want to force a refresh of the page to ensure all state and cache is cleared
    window.location.href = '/bounties';
  };
}

export function Logout() {
  const handleLogout = useLogout();

  return (
    <Button type="button" onClick={handleLogout}>
      Sign out
    </Button>
  );
}

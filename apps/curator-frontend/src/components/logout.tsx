import { Button } from '@geo/design-system';
import { usePrivy } from '@privy-io/react-auth';
import { useNavigate } from '@tanstack/react-router';

/**
 * Reusable logout hook that handles Privy logout, cache clearing, and navigation
 */
export function useLogout() {
  const { logout: privyLogout } = usePrivy();
  const navigate = useNavigate();

  return async () => {
    await privyLogout();
    navigate({ to: '/bounties' });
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

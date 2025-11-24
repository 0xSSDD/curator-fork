import { useGeoAccount } from '@geo/design-system';
import { useLocation, useNavigate } from '@tanstack/react-router';
import { type ReactNode, useEffect } from 'react';

interface RouteGuardProps {
  children: ReactNode;
}

/**
 * Generic route guard component that handles app-wide routing logic.
 * Currently handles:
 * - Onboarding redirect: New users are redirected to '/' to complete profile setup
 *
 * Future guards can be added here (e.g., auth checks, feature flags, etc.)
 */
export function RouteGuard({ children }: RouteGuardProps) {
  const geoAccount = useGeoAccount();
  const navigate = useNavigate();
  const location = useLocation();

  // Guard: Onboarding redirect for new users
  useEffect(() => {
    if (geoAccount.status !== 'signed-in') return;

    const needsOnboarding =
      geoAccount.onboardingStep === 'edit-profile' ||
      geoAccount.onboardingStep === 'create-account-space' ||
      geoAccount.onboardingStep === 'finalizing-account-space';

    if (needsOnboarding && location.pathname !== '/') {
      navigate({ to: '/' });
    }
  }, [geoAccount, location.pathname, navigate]);

  return <>{children}</>;
}

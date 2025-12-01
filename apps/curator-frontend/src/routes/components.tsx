import { createFileRoute } from '@tanstack/react-router';
import { EditProfile } from '@/components/edit-profile';
import OnBoardingDashboard from '@/components/onboarding-dashboard';
import RsvpToNonRecurringDashboard from '@/components/rsvp-to-nonrecurring-dashboard';

export const Route = createFileRoute('/components')({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <article className="flex flex-col gap-8">
      <h1>Component test page</h1>

      <section>
        <RsvpToNonRecurringDashboard />
      </section>
      <section>
        <OnBoardingDashboard />
      </section>
      <section className="box">
        <EditProfile
          onSubmit={(data) => {
            console.log('Form submitted:', data);
          }}
        />
      </section>
    </article>
  );
}

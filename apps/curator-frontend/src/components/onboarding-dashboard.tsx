import { BountyFilledIcon } from '@/icons/icons';
import { CompleteProfileCard, CompleteTrainingCard, JoinSpaceCard } from './complete-profile-card';
import OnboardingChecklist from './onboarding-checklist';
import SectionBody from './section-body';
import SectionTitle from './section-title';

export default function OnBoardingDashboard() {
  return (
    <div>
      <div className="flex flex-col gap-6">
        <SectionTitle icon={<BountyFilledIcon width={32} height={32} />} content={'1,000'} />
        <div className="flex flex-row gap-6">
          <div className="flex flex-col gap-6 flex-[3]">
            <div className="flex flex-col gap-4">
              <CompleteProfileCard />
              <JoinSpaceCard />
              <CompleteTrainingCard />
            </div>
            <SectionBody title={'My bounties'}>
              <p className="w-full flex items-center body-copy text-dark-text flex-grow-0">
                {'Bounties are space tasks like adding, editing, or fixing data. Unlock bounties by joining a space.'}
              </p>
            </SectionBody>
          </div>
          <div className="flex flex-col gap-6 flex-[1]">
            <OnboardingChecklist />
            <SectionBody title={'Community calls'}>
              <p className="w-full flex items-center body-copy text-dark-text flex-grow-0">
                {'Join any space to see all upcoming calls'}
              </p>
            </SectionBody>
          </div>
        </div>
      </div>
    </div>
  );
}
